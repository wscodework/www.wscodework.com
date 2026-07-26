import { useState, useCallback } from 'react';
import { submitFeedback as fbSubmit } from '../lib/feedbackService';

export default function useFeedbackSubmit(userEmail) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const submitFeedback = useCallback(async (rating, comment) => {
    if (!userEmail) {
      return { success: false, error: 'Authentication required' };
    }

    if (rating < 1 || rating > 5) {
      return { success: false, error: 'Invalid rating' };
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      await fbSubmit({ email: userEmail, rating, comment });

      // Also try the old Google Apps Script endpoint as backup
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
          // Backup endpoint unavailable — Firestore already saved
        }
      }

      setSubmitStatus('success');
      return { success: true };
    } catch (error) {
      setSubmitStatus('error');
      return { success: false, error: error.message };
    } finally {
      setIsSubmitting(false);
    }
  }, [userEmail]);

  const clearStatus = () => setSubmitStatus(null);

  return { isSubmitting, submitStatus, submitFeedback, clearStatus };
}
