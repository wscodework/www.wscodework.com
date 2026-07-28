import { useState, useEffect } from 'react';
import { Bell, X, BellOff } from 'lucide-react';

const STORAGE_KEY = 'ws_notif_pref';

function getPermissionState() {
  if (typeof window === 'undefined') return 'unknown';
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    if (val === 'dismissed' || val === 'subscribed') return val;
  } catch { /* ignore */ }
  return 'unknown';
}

export default function NotificationPrompt() {
  const [visible, setVisible] = useState(false);
  const [status, setStatus] = useState(getPermissionState());
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    if (status !== 'unknown') return;
    const timer = setTimeout(() => setVisible(true), 12000);
    return () => clearTimeout(timer);
  }, [status]);

  useEffect(() => {
    if (!visible) return;
    const t = setInterval(() => setPulse((p) => !p), 2000);
    return () => clearInterval(t);
  }, [visible]);

  const handleAllow = async () => {
    if (!('Notification' in window)) {
      localStorage.setItem(STORAGE_KEY, 'dismissed');
      setStatus('dismissed');
      setVisible(false);
      return;
    }

    const result = await Notification.requestPermission();
    if (result === 'granted') {
      localStorage.setItem(STORAGE_KEY, 'subscribed');
      setStatus('subscribed');
      try {
        new Notification('WS.CodeWork', {
          body: 'Thanks for subscribing! We\'ll let you know when we have news.',
          icon: '/logo.webp',
          tag: 'ws-welcome',
        });
      } catch { /* ignore — notification may be blocked by browser policy */ }
    } else {
      localStorage.setItem(STORAGE_KEY, 'dismissed');
      setStatus('dismissed');
    }
    setVisible(false);
  };

  const handleDismiss = () => {
    localStorage.setItem(STORAGE_KEY, 'dismissed');
    setStatus('dismissed');
    setVisible(false);
  };

  if (status !== 'unknown' || !visible) return null;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 9999,
        maxWidth: '340px',
        width: '100%',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0) scale(1)' : 'translateY(12px) scale(0.97)',
        transition: 'all 0.5s cubic-bezier(0.33, 1, 0.68, 1)',
        pointerEvents: visible ? 'auto' : 'none',
      }}
    >
      <div
        className="glass"
        style={{
          padding: '16px',
          border: '1px solid var(--border-color)',
          borderRadius: '12px',
          background: 'rgba(7,10,18,0.95)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          boxShadow: '0 16px 48px rgba(0,0,0,0.5), 0 0 1px rgba(0,255,157,0.15)',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              width: '28px', height: '28px', borderRadius: '6px',
              background: 'rgba(0,255,157,0.1)', border: '1px solid rgba(0,255,157,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Bell size={14} style={{
                color: 'var(--primary-color)',
                transform: pulse ? 'rotate(-12deg)' : 'rotate(0deg)',
                transition: 'transform 0.4s cubic-bezier(0.33, 1, 0.68, 1)',
              }} />
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--primary-color)', fontWeight: 600 }}>
                notifications.service
              </div>
              <div style={{ fontSize: '0.6rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                status: awaiting_input
              </div>
            </div>
          </div>
          <button
            onClick={handleDismiss}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: 'var(--text-muted)', padding: '4px',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.color = '#ff5f56'; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-muted)'; }}
          >
            <X size={14} />
          </button>
        </div>

        {/* Body */}
        <div style={{
          fontSize: '0.78rem', fontFamily: 'var(--font-mono)', color: '#a0aec0',
          lineHeight: 1.6, marginBottom: '12px',
        }}>
          <span style={{ color: 'var(--secondary-color)' }}>&gt;</span> Want to know when we post new work or updates?
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={handleAllow}
            style={{
              flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
              background: 'rgba(0,255,157,0.1)', border: '1px solid rgba(0,255,157,0.3)',
              color: 'var(--primary-color)', padding: '8px 14px', borderRadius: '6px',
              cursor: 'pointer', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 600,
              transition: 'all 0.3s cubic-bezier(0.33, 1, 0.68, 1)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(0,255,157,0.2)';
              e.currentTarget.style.boxShadow = '0 0 16px rgba(0,255,157,0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(0,255,157,0.1)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <Bell size={13} /> // allow
          </button>
          <button
            onClick={handleDismiss}
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
              color: 'var(--text-muted)', padding: '8px 14px', borderRadius: '6px',
              cursor: 'pointer', fontFamily: 'var(--font-mono)', fontSize: '0.75rem',
              transition: 'all 0.3s cubic-bezier(0.33, 1, 0.68, 1)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
              e.currentTarget.style.color = '#a0aec0';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
              e.currentTarget.style.color = 'var(--text-muted)';
            }}
          >
            <BellOff size={13} /> // dismiss
          </button>
        </div>

        {/* Footer hint */}
        <div style={{
          fontSize: '0.6rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)',
          marginTop: '10px', opacity: 0.5, display: 'flex', alignItems: 'center', gap: '4px',
        }}>
          you can change this anytime in browser settings
        </div>
      </div>
    </div>
  );
}
