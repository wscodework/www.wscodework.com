import { useState, useMemo } from 'react';

const FEEDBACK_KEY = 'ws_feedbacks';

function readFeedbacks() {
  try {
    const data = localStorage.getItem(FEEDBACK_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function writeFeedbacks(list) {
  localStorage.setItem(FEEDBACK_KEY, JSON.stringify(list));
}

export function useStoredFeedbacks() {
  const [feedbacks, setFeedbacks] = useState(readFeedbacks);

  // Expose a refresh so parent can trigger re-read after submit
  const refresh = useMemo(() => () => setFeedbacks(readFeedbacks()), []);

  return useMemo(() => ({ list: feedbacks, refresh }), [feedbacks, refresh]);
}

export default function useFeedbackSubmit(userEmail) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const submitFeedback = async (rating, comment) => {
    if (!userEmail) {
      return { success: false, error: 'Authentication required' };
    }

    if (rating < 1 || rating > 5) {
      return { success: false, error: 'Invalid rating' };
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const endpoint = import.meta.env.VITE_FEEDBACK_ENDPOINT;

      if (endpoint) {
        try {
          await fetch(endpoint, {
            method: 'POST',
            mode: 'cors',
            redirect: 'follow',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: `action=submit_feedback&email=${encodeURIComponent(userEmail)}&rating=${rating}&comment=${encodeURIComponent(comment)}&timestamp=${Date.now()}`
          });
        } catch {
          // Endpoint unavailable — continue with local storage
        }
      }

      const feedback = {
        email: userEmail,
        rating,
        comment,
        timestamp: Date.now(),
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
      };

      const all = readFeedbacks();
      all.unshift(feedback);
      writeFeedbacks(all);

      setSubmitStatus('success');
      return { success: true };
    } catch (error) {
      setSubmitStatus('error');
      return { success: false, error: error.message };
    } finally {
      setIsSubmitting(false);
    }
  };

  const clearStatus = () => setSubmitStatus(null);

  return { isSubmitting, submitStatus, submitFeedback, clearStatus };
}
