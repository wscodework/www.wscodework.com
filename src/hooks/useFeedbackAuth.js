import { useState } from 'react';

const AUTH_KEY = 'ws_feedback_auth';

function getInitialAuth() {
  if (typeof window === 'undefined') return { isAuthenticated: false, email: '' };
  try {
    const data = localStorage.getItem(AUTH_KEY);
    if (data) {
      const parsed = JSON.parse(data);
      if (parsed.email && parsed.timestamp) {
        const hoursSinceLogin = (Date.now() - parsed.timestamp) / (1000 * 60 * 60);
        if (hoursSinceLogin < 168) {
          return { isAuthenticated: true, email: parsed.email };
        }
        localStorage.removeItem(AUTH_KEY);
      }
    }
  } catch {
    try { localStorage.removeItem(AUTH_KEY); } catch {}
  }
  return { isAuthenticated: false, email: '' };
}

export default function useFeedbackAuth() {
  const initial = getInitialAuth();
  const [isAuthenticated, setIsAuthenticated] = useState(initial.isAuthenticated);
  const [userEmail, setUserEmail] = useState(initial.email);
  const [isLoading, setIsLoading] = useState(false);

  const login = async (email) => {
    if (!email || !email.includes('@')) {
      return { success: false, error: 'Invalid email address' };
    }

    setIsLoading(true);

    try {
      const endpoint = import.meta.env.VITE_FEEDBACK_ENDPOINT;

      if (endpoint) {
        try {
          await fetch(endpoint, {
            method: 'POST',
            mode: 'cors',
            redirect: 'follow',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: `action=auth&email=${encodeURIComponent(email)}`
          });
        } catch {
          // Endpoint unavailable — continue with local auth
        }
      }

      const sessionData = {
        email: email,
        timestamp: Date.now(),
        token: btoa(email + ':' + Date.now())
      };

      localStorage.setItem(AUTH_KEY, JSON.stringify(sessionData));
      setIsAuthenticated(true);
      setUserEmail(email);

      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem(AUTH_KEY);
    setIsAuthenticated(false);
    setUserEmail('');
  };

  return { isAuthenticated, userEmail, isLoading, login, logout };
}
