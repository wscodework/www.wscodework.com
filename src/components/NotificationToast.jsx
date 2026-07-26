import { useState, useEffect, useCallback } from 'react';
import { Bell, X } from 'lucide-react';
import { getRecentNotifications, markNotificationRead } from '../lib/notificationService';

export default function NotificationToast() {
  const [visibleToast, setVisibleToast] = useState(null);
  const [dismissed, setDismissed] = useState(new Set());

  const handleDismiss = useCallback(async (id) => {
    setDismissed((prev) => new Set([...prev, id]));
    setVisibleToast(null);
    try {
      await markNotificationRead(id);
    } catch { /* ignore */ }
  }, []);

  useEffect(() => {
    const unsub = getRecentNotifications((items) => {
      const unread = items.filter((n) => !n.read && !dismissed.has(n.id));
      if (unread.length > 0 && !visibleToast) {
        setVisibleToast(unread[0]);
      }
    }, 5);
    return () => unsub();
  }, [dismissed, visibleToast]);

  useEffect(() => {
    if (!visibleToast) return;
    const timer = setTimeout(() => {
      handleDismiss(visibleToast.id);
    }, 10000);
    return () => clearTimeout(timer);
  }, [visibleToast, handleDismiss]);

  if (!visibleToast) return null;

  return (
    <div className="notification-toast">
      <div className="notification-toast-inner glass">
        <div className="notification-toast-header">
          <div className="notification-toast-icon">
            <Bell size={14} />
          </div>
          <span className="notification-toast-title">{visibleToast.title}</span>
          <button
            className="notification-toast-close"
            onClick={() => handleDismiss(visibleToast.id)}
          >
            <X size={12} />
          </button>
        </div>
        <p className="notification-toast-body">{visibleToast.body}</p>
        <div className="notification-toast-progress" />
      </div>
    </div>
  );
}
