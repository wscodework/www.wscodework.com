import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  MessageSquare,
  Bell,
  LogOut,
  CheckCircle,
  XCircle,
  Trash2,
  Clock,
  Star,
  Send,
  Filter,
  Search,
  AlertTriangle,
  Settings,
  Key,
} from 'lucide-react';
import useAdminAuth from '../hooks/useAdminAuth';
import { getAllFeedbacks, updateFeedbackStatus, deleteFeedback } from '../lib/feedbackService';
import { sendNotification, getAllNotifications, deleteNotification } from '../lib/notificationService';

function timeAgo(ts) {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  return `${months}mo ago`;
}

function ActionToast({ message, type, onDismiss }) {
  useEffect(() => {
    const t = setTimeout(onDismiss, 4000);
    return () => clearTimeout(t);
  }, [onDismiss]);

  const colors = {
    success: { bg: 'rgba(0,255,157,0.1)', border: 'rgba(0,255,157,0.3)', color: 'var(--primary-color)' },
    error: { bg: 'rgba(255,77,77,0.1)', border: 'rgba(255,77,77,0.3)', color: '#ff4d4d' },
  };
  const c = colors[type] || colors.error;

  return (
    <div style={{
      position: 'fixed', top: '24px', right: '24px', zIndex: 10000,
      padding: '12px 20px', borderRadius: '8px', fontFamily: 'var(--font-mono)', fontSize: '0.8rem',
      background: c.bg, border: `1px solid ${c.border}`, color: c.color,
      boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
      animation: 'fadeInUp 0.3s ease both',
    }}>
      {type === 'success'
        ? <CheckCircle size={14} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
        : <AlertTriangle size={14} style={{ marginRight: '8px', verticalAlign: 'middle' }} />}
      {message}
    </div>
  );
}

export default function AdminDashboard() {
  const { isAuthenticated, logout, changePassword } = useAdminAuth();
  const navigate = useNavigate();
  const [feedbacks, setFeedbacks] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [activeTab, setActiveTab] = useState('feedback');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterRating, setFilterRating] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [notifTitle, setNotifTitle] = useState('');
  const [notifBody, setNotifBody] = useState('');
  const [notifSending, setNotifSending] = useState(false);
  const [toast, setToast] = useState(null);
  const [loadingAction, setLoadingAction] = useState(null);
  const [pwCurrent, setPwCurrent] = useState('');
  const [pwNew, setPwNew] = useState('');
  const [pwConfirm, setPwConfirm] = useState('');
  const [pwChanging, setPwChanging] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/admin');
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    if (!isAuthenticated) return;
    const unsub = getAllFeedbacks(setFeedbacks);
    return () => unsub();
  }, [isAuthenticated]);

  useEffect(() => {
    if (!isAuthenticated) return;
    const unsub = getAllNotifications(setNotifications);
    return () => unsub();
  }, [isAuthenticated]);

  const showToast = useCallback((message, type = 'error') => {
    setToast({ message, type, key: Date.now() });
  }, []);

  const handleApprove = useCallback(async (id) => {
    setLoadingAction(`approve-${id}`);
    try {
      await updateFeedbackStatus(id, 'approved');
      showToast('Feedback approved', 'success');
    } catch (err) {
      console.error('Approve failed:', err);
      showToast(`Failed to approve: ${err.message}`);
    } finally {
      setLoadingAction(null);
    }
  }, [showToast]);

  const handleReject = useCallback(async (id) => {
    setLoadingAction(`reject-${id}`);
    try {
      await updateFeedbackStatus(id, 'rejected');
      showToast('Feedback rejected', 'success');
    } catch (err) {
      console.error('Reject failed:', err);
      showToast(`Failed to reject: ${err.message}`);
    } finally {
      setLoadingAction(null);
    }
  }, [showToast]);

  const handleDelete = useCallback(async (id) => {
    setLoadingAction(`delete-${id}`);
    try {
      await deleteFeedback(id);
      setConfirmDelete(null);
      showToast('Feedback deleted', 'success');
    } catch (err) {
      console.error('Delete failed:', err);
      showToast(`Failed to delete: ${err.message}`);
    } finally {
      setLoadingAction(null);
    }
  }, [showToast]);

  const handleSendNotification = useCallback(async (e) => {
    e.preventDefault();
    if (!notifTitle.trim() || !notifBody.trim()) return;
    setNotifSending(true);
    try {
      await sendNotification({ title: notifTitle, body: notifBody });
      setNotifTitle('');
      setNotifBody('');
      showToast('Notification sent!', 'success');
    } catch (err) {
      console.error('Notification failed:', err);
      showToast(`Failed to send: ${err.message}`);
    } finally {
      setNotifSending(false);
    }
  }, [notifTitle, notifBody, showToast]);

  const handleDeleteNotification = useCallback(async (id) => {
    setLoadingAction(`notif-${id}`);
    try {
      await deleteNotification(id);
      showToast('Notification deleted', 'success');
    } catch (err) {
      console.error('Delete notification failed:', err);
      showToast(`Failed to delete: ${err.message}`);
    } finally {
      setLoadingAction(null);
    }
  }, [showToast]);

  const handleChangePassword = useCallback(async (e) => {
    e.preventDefault();
    if (pwNew !== pwConfirm) {
      showToast('New passwords do not match');
      return;
    }
    setPwChanging(true);
    try {
      const result = changePassword(pwCurrent, pwNew);
      if (result.success) {
        showToast('Password changed successfully', 'success');
        setPwCurrent('');
        setPwNew('');
        setPwConfirm('');
      } else {
        showToast(result.error);
      }
    } catch (err) {
      showToast(`Failed to change password: ${err.message}`);
    } finally {
      setPwChanging(false);
    }
  }, [pwCurrent, pwNew, pwConfirm, changePassword, showToast]);

  const handleLogout = useCallback(() => {
    logout();
    navigate('/admin');
  }, [logout, navigate]);

  const filteredFeedbacks = feedbacks.filter((fb) => {
    if (filterStatus !== 'all' && fb.status !== filterStatus) return false;
    if (filterRating > 0 && fb.rating !== filterRating) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      if (
        !fb.email?.toLowerCase().includes(q) &&
        !fb.comment?.toLowerCase().includes(q)
      ) return false;
    }
    return true;
  });

  const stats = {
    total: feedbacks.length,
    pending: feedbacks.filter((f) => f.status === 'pending').length,
    approved: feedbacks.filter((f) => f.status === 'approved').length,
    rejected: feedbacks.filter((f) => f.status === 'rejected').length,
  };

  if (!isAuthenticated) return null;

  return (
    <div className="admin-dashboard">
      {toast && (
        <ActionToast
          key={toast.key}
          message={toast.message}
          type={toast.type}
          onDismiss={() => setToast(null)}
        />
      )}

      <aside className="admin-sidebar">
        <div className="admin-sidebar-header">
          <LayoutDashboard size={18} />
          <span>Admin Panel</span>
        </div>

        <nav className="admin-nav">
          <button
            className={`admin-nav-btn ${activeTab === 'feedback' ? 'active' : ''}`}
            onClick={() => setActiveTab('feedback')}
          >
            <MessageSquare size={15} />
            Feedback
            {stats.pending > 0 && <span className="admin-badge">{stats.pending}</span>}
          </button>
          <button
            className={`admin-nav-btn ${activeTab === 'notifications' ? 'active' : ''}`}
            onClick={() => setActiveTab('notifications')}
          >
            <Bell size={15} />
            Notifications
          </button>
          <button
            className={`admin-nav-btn ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveTab('settings')}
          >
            <Settings size={15} />
            Settings
          </button>
        </nav>

        <div className="admin-sidebar-stats">
          <div className="admin-stat">
            <span className="admin-stat-value">{stats.total}</span>
            <span className="admin-stat-label">Total</span>
          </div>
          <div className="admin-stat">
            <span className="admin-stat-value pending">{stats.pending}</span>
            <span className="admin-stat-label">Pending</span>
          </div>
          <div className="admin-stat">
            <span className="admin-stat-value approved">{stats.approved}</span>
            <span className="admin-stat-label">Approved</span>
          </div>
          <div className="admin-stat">
            <span className="admin-stat-value rejected">{stats.rejected}</span>
            <span className="admin-stat-label">Rejected</span>
          </div>
        </div>

        <button className="admin-logout-btn" onClick={handleLogout}>
          <LogOut size={14} /> Logout
        </button>
      </aside>

      <main className="admin-main">
        {activeTab === 'feedback' && (
          <div className="admin-feedback-panel">
            <div className="admin-panel-header">
              <h2>Feedback Management</h2>
              <p>{filteredFeedbacks.length} results</p>
            </div>

            <div className="admin-filters">
              <div className="admin-filter-group">
                <Filter size={13} />
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="admin-select"
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>

              <div className="admin-filter-group">
                <Star size={13} />
                <select
                  value={filterRating}
                  onChange={(e) => setFilterRating(Number(e.target.value))}
                  className="admin-select"
                >
                  <option value={0}>All Ratings</option>
                  <option value={5}>5 Stars</option>
                  <option value={4}>4 Stars</option>
                  <option value={3}>3 Stars</option>
                  <option value={2}>2 Stars</option>
                  <option value={1}>1 Star</option>
                </select>
              </div>

              <div className="admin-search-group">
                <Search size={13} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search email or comment..."
                  className="admin-search-input"
                />
              </div>
            </div>

            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Email</th>
                    <th>Rating</th>
                    <th>Comment</th>
                    <th>Status</th>
                    <th>Time</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredFeedbacks.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="admin-empty">
                        No feedback found matching your filters.
                      </td>
                    </tr>
                  ) : (
                    filteredFeedbacks.map((fb) => (
                      <tr key={fb.id} className={`admin-row-${fb.status}`}>
                        <td className="admin-cell-email">{fb.email}</td>
                        <td>
                          <div className="admin-cell-rating">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <Star
                                key={s}
                                size={11}
                                fill={s <= fb.rating ? 'var(--primary-color)' : 'transparent'}
                                style={{ color: s <= fb.rating ? 'var(--primary-color)' : 'var(--text-muted)' }}
                              />
                            ))}
                          </div>
                        </td>
                        <td className="admin-cell-comment">{fb.comment || '—'}</td>
                        <td>
                          <span className={`admin-status-badge ${fb.status}`}>
                            {fb.status}
                          </span>
                        </td>
                        <td className="admin-cell-time">{timeAgo(fb.timestamp)}</td>
                        <td>
                          <div className="admin-actions">
                            {fb.status !== 'approved' && (
                              <button
                                className="admin-action-btn approve"
                                onClick={() => handleApprove(fb.id)}
                                title="Approve"
                                disabled={loadingAction === `approve-${fb.id}`}
                                style={{ opacity: loadingAction === `approve-${fb.id}` ? 0.5 : 1 }}
                              >
                                <CheckCircle size={14} />
                              </button>
                            )}
                            {fb.status !== 'rejected' && (
                              <button
                                className="admin-action-btn reject"
                                onClick={() => handleReject(fb.id)}
                                title="Reject"
                                disabled={loadingAction === `reject-${fb.id}`}
                                style={{ opacity: loadingAction === `reject-${fb.id}` ? 0.5 : 1 }}
                              >
                                <XCircle size={14} />
                              </button>
                            )}
                            {confirmDelete === fb.id ? (
                              <div className="admin-confirm-delete">
                                <button onClick={() => handleDelete(fb.id)} className="yes">Yes</button>
                                <button onClick={() => setConfirmDelete(null)} className="no">No</button>
                              </div>
                            ) : (
                              <button
                                className="admin-action-btn delete"
                                onClick={() => setConfirmDelete(fb.id)}
                                title="Delete"
                                disabled={loadingAction === `delete-${fb.id}`}
                                style={{ opacity: loadingAction === `delete-${fb.id}` ? 0.5 : 1 }}
                              >
                                <Trash2 size={14} />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="admin-notifications-panel">
            <div className="admin-panel-header">
              <h2>Send Notification</h2>
              <p>Broadcast to all visitors</p>
            </div>

            <form onSubmit={handleSendNotification} className="admin-notif-form">
              <div className="admin-notif-field">
                <label>Title</label>
                <input
                  type="text"
                  value={notifTitle}
                  onChange={(e) => setNotifTitle(e.target.value)}
                  placeholder="Notification title..."
                  className="admin-notif-input"
                  required
                />
              </div>
              <div className="admin-notif-field">
                <label>Body</label>
                <textarea
                  value={notifBody}
                  onChange={(e) => setNotifBody(e.target.value)}
                  placeholder="Notification message..."
                  rows={4}
                  className="admin-notif-textarea"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={notifSending || !notifTitle.trim() || !notifBody.trim()}
                className="btn btn-primary admin-notif-send-btn"
              >
                {notifSending ? (
                  '> Sending...'
                ) : (
                  <>
                    <Send size={14} /> // send_notification
                  </>
                )}
              </button>
            </form>

            <div className="admin-notif-history">
              <h3>
                <Clock size={14} /> Notification History
              </h3>
              <div className="admin-notif-list">
                {notifications.length === 0 ? (
                  <p className="admin-empty">No notifications sent yet.</p>
                ) : (
                  notifications.map((n) => (
                    <div key={n.id} className="admin-notif-item">
                      <div className="admin-notif-item-header">
                        <strong>{n.title}</strong>
                        <span>{timeAgo(n.timestamp)}</span>
                      </div>
                      <p>{n.body}</p>
                      <button
                        className="admin-action-btn delete"
                        onClick={() => handleDeleteNotification(n.id)}
                        disabled={loadingAction === `notif-${n.id}`}
                      >
                        <Trash2 size={12} /> Delete
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="admin-settings-panel">
            <div className="admin-panel-header">
              <h2>Settings</h2>
              <p>Manage your admin account</p>
            </div>

            <div className="glass" style={{ padding: '24px', border: '1px solid var(--border-color)', borderRadius: '12px', maxWidth: '400px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
                <Key size={16} style={{ color: 'var(--primary-color)' }} />
                <h3 style={{ fontSize: '1rem', fontFamily: 'var(--font-mono)' }}>Change Password</h3>
              </div>

              <form onSubmit={handleChangePassword} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div>
                  <label style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                    Current Password
                  </label>
                  <input
                    type="password"
                    value={pwCurrent}
                    onChange={(e) => setPwCurrent(e.target.value)}
                    className="admin-notif-input"
                    required
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                    New Password
                  </label>
                  <input
                    type="password"
                    value={pwNew}
                    onChange={(e) => setPwNew(e.target.value)}
                    className="admin-notif-input"
                    minLength={4}
                    required
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                    Confirm New Password
                  </label>
                  <input
                    type="password"
                    value={pwConfirm}
                    onChange={(e) => setPwConfirm(e.target.value)}
                    className="admin-notif-input"
                    minLength={4}
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={pwChanging || !pwCurrent || !pwNew || !pwConfirm}
                  className="btn btn-primary"
                  style={{ marginTop: '4px' }}
                >
                  {pwChanging ? '> Changing...' : '// update_password'}
                </button>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}