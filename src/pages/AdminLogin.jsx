import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Lock, ArrowRight } from 'lucide-react';
import useAdminAuth from '../hooks/useAdminAuth';

export default function AdminLogin() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAdminAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    await new Promise((r) => setTimeout(r, 400));

    const result = login(password);
    setIsLoading(false);

    if (result.success) {
      navigate('/admin/dashboard');
    } else {
      setError(result.error);
      setPassword('');
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-bg" />

      <div className="admin-login-card glass">
        <div className="admin-login-header">
          <div className="admin-login-icon">
            <Shield size={32} />
          </div>
          <h1>Admin Access</h1>
          <p>WS.CodeWork Control Panel</p>
        </div>

        <form onSubmit={handleSubmit} className="admin-login-form">
          <div className="admin-input-group">
            <Lock size={14} />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password..."
              autoFocus
              className="admin-password-input"
            />
          </div>

          {error && (
            <div className="admin-error-msg">
              &gt;&gt; {error}
            </div>
          )}

          <button
            type="submit"
            disabled={!password || isLoading}
            className="btn btn-primary admin-login-btn"
          >
            {isLoading ? (
              '> Authenticating...'
            ) : (
              <>
                <ArrowRight size={14} /> // authenticate
              </>
            )}
          </button>
        </form>

        <div className="admin-login-footer">
          <span style={{ color: 'var(--secondary-color)' }}>$</span> access denied if unauthorized
        </div>
      </div>
    </div>
  );
}
