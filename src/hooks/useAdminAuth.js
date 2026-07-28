import { useState, useCallback } from 'react';

const ADMIN_KEY = 'ws_admin_auth';
const ADMIN_PW_KEY = 'ws_admin_password';
const SESSION_DURATION = 24 * 60 * 60 * 1000; // 24 hours

function getStoredAuth() {
  if (typeof window === 'undefined') return false;
  try {
    const data = localStorage.getItem(ADMIN_KEY);
    if (data) {
      const parsed = JSON.parse(data);
      if (parsed.authenticated && parsed.timestamp) {
        if (Date.now() - parsed.timestamp < SESSION_DURATION) {
          return true;
        }
        localStorage.removeItem(ADMIN_KEY);
      }
    }
  } catch {
    try { localStorage.removeItem(ADMIN_KEY); } catch {}
  }
  return false;
}

function getExpectedHash() {
  if (typeof window === 'undefined') return import.meta.env.VITE_ADMIN_PASSWORD_HASH || '';
  return localStorage.getItem(ADMIN_PW_KEY) || import.meta.env.VITE_ADMIN_PASSWORD_HASH || '';
}

export default function useAdminAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState(getStoredAuth);

  const login = useCallback((password) => {
    const hashed = btoa(password);
    const expected = getExpectedHash();

    if (!expected) {
      return { success: false, error: 'Admin password not configured' };
    }

    if (hashed === expected) {
      localStorage.setItem(ADMIN_KEY, JSON.stringify({
        authenticated: true,
        timestamp: Date.now(),
      }));
      setIsAuthenticated(true);
      return { success: true };
    }

    return { success: false, error: 'Invalid password' };
  }, []);

  const changePassword = useCallback((currentPassword, newPassword) => {
    const currentHashed = btoa(currentPassword);
    const expected = getExpectedHash();

    if (currentHashed !== expected) {
      return { success: false, error: 'Current password is incorrect' };
    }

    if (!newPassword || newPassword.length < 4) {
      return { success: false, error: 'New password must be at least 4 characters' };
    }

    const newHashed = btoa(newPassword);
    localStorage.setItem(ADMIN_PW_KEY, newHashed);
    return { success: true };
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(ADMIN_KEY);
    setIsAuthenticated(false);
  }, []);

  return { isAuthenticated, login, changePassword, logout };
}
