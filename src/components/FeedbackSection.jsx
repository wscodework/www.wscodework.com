import { useState, useRef, useEffect, useCallback, useMemo, memo } from 'react';
import { Star, LogOut, Send, MessageSquare, Shield } from 'lucide-react';
import useFeedbackAuth from '../hooks/useFeedbackAuth';
import useFeedbackSubmit, { useStoredFeedbacks } from '../hooks/useFeedbackSubmit';
import TerminalLoader from './TerminalLoader';
import ContributionGraph from './ContributionGraph';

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

const StarRating = memo(function StarRating({ rating, hoverRating, onRate, onHover, onLeave }) {
  return (
    <div style={{ display: 'flex', gap: '8px' }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          onClick={() => onRate(star)}
          onMouseEnter={() => onHover(star)}
          onMouseLeave={onLeave}
          className="star-btn"
          aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
        >
          <Star
            size={28}
            fill={star <= (hoverRating || rating) ? 'var(--primary-color)' : 'transparent'}
            style={{
              color: star <= (hoverRating || rating) ? 'var(--primary-color)' : 'var(--text-muted)',
              transition: 'all 0.2s'
            }}
          />
        </button>
      ))}
    </div>
  );
});

const TestimonialCard = memo(function TestimonialCard({ fb }) {
  return (
    <article className="testimonial-card">
      <div className="testimonial-card-header">
        <div style={{ display: 'flex', gap: '2px' }}>
          {[1, 2, 3, 4, 5].map((s) => (
            <Star key={s} size={12} fill={s <= fb.rating ? 'var(--primary-color)' : 'transparent'} style={{ color: s <= fb.rating ? 'var(--primary-color)' : 'var(--text-muted)' }} />
          ))}
        </div>
        <span className="testimonial-card-email">
          {fb.email}
        </span>
        <span className="testimonial-card-time">
          {timeAgo(fb.timestamp)}
        </span>
      </div>
      <p className="testimonial-card-comment">
        &quot;{fb.comment}&quot;
      </p>
    </article>
  );
});

export default function FeedbackSection() {
  const { isAuthenticated, userEmail, isLoading: authLoading, login, logout } = useFeedbackAuth();
  const { isSubmitting, submitStatus, submitFeedback } = useFeedbackSubmit(userEmail);
  const { list: storedFeedbacks, refresh: refreshStoredFeedbacks } = useStoredFeedbacks();
  const [emailInput, setEmailInput] = useState('');
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [cliHistory, setCliHistory] = useState([
    'Feedback Terminal v1.0.0',
    'Status: AWAITING AUTHENTICATION',
    'Enter your email to authenticate and submit feedback.'
  ]);

  const terminalBodyRef = useRef(null);
  const commentInputRef = useRef(null);
  const scrollTimerRef = useRef(null);

  const scrollTerminal = useCallback(() => {
    if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
    scrollTimerRef.current = setTimeout(() => {
      if (terminalBodyRef.current) {
        terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
      }
    }, 50);
  }, []);

  useEffect(() => {
    scrollTerminal();
    return () => clearTimeout(scrollTimerRef.current);
  }, [cliHistory, scrollTerminal]);

  useEffect(() => {
    if (isAuthenticated && commentInputRef.current) {
      commentInputRef.current.focus();
    }
  }, [isAuthenticated]);

  const handleEmailChange = useCallback((e) => setEmailInput(e.target.value), []);
  const handleCommentChange = useCallback((e) => setComment(e.target.value), []);
  const handleHover = useCallback((v) => setHoverRating(v), []);
  const handleHoverLeave = useCallback(() => setHoverRating(0), []);

  const handleAuth = useCallback(async (e) => {
    e.preventDefault();
    if (!emailInput.trim() || !emailInput.includes('@')) {
      setCliHistory(prev => [...prev, '>> Invalid email format. Try again.']);
      return;
    }

    setCliHistory(prev => [
      ...prev,
      `guest@feedback:~$ auth ${emailInput}`,
      '>> Authenticating...'
    ]);

    const result = await login(emailInput);

    if (result.success) {
      setCliHistory(prev => [
        ...prev,
        '>> ACCESS GRANTED. Session initialized.',
        `>> Welcome, ${emailInput}`,
        '>> Rate our website (1-5 stars) and leave your feedback below.'
      ]);
    } else {
      setCliHistory(prev => [
        ...prev,
        `>> ERROR: ${result.error || 'Authentication failed'}`,
        '>> Please try again.'
      ]);
    }
  }, [emailInput, login]);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    if (rating === 0) {
      setCliHistory(prev => [...prev, '>> Please select a rating before submitting.']);
      return;
    }

    setCliHistory(prev => [
      ...prev,
      `guest@feedback:~$ submit --rating=${rating}`,
      '>> Submitting feedback...'
    ]);

    const result = await submitFeedback(rating, comment);

    if (result.success) {
      setCliHistory(prev => [
        ...prev,
        '>> FEEDBACK SUBMITTED SUCCESSFULLY.',
        '>> Thank you for your input!',
        '>> Your feedback is now visible below.',
        '>> Session remains active for further feedback.'
      ]);
      setRating(0);
      setComment('');
      refreshStoredFeedbacks();
    } else {
      setCliHistory(prev => [
        ...prev,
        `>> ERROR: ${result.error || 'Submission failed'}`,
        '>> Please try again.'
      ]);
    }
  }, [rating, comment, submitFeedback, refreshStoredFeedbacks]);

  const handleLogout = useCallback(() => {
    logout();
    setEmailInput('');
    setRating(0);
    setComment('');
    setCliHistory(prev => [
      ...prev,
      'guest@feedback:~$ logout',
      '>> Session terminated.',
      '>> Status: AWAITING AUTHENTICATION'
    ]);
  }, [logout]);

  const terminalLines = useMemo(() => cliHistory.map((text, idx) => (
    <div key={idx} className={
      text.startsWith('guest@feedback') ? 'feedback-line-user' :
      text.startsWith('>>') ? 'feedback-line-info' :
      'feedback-line-muted'
    }>
      {text}
    </div>
  )), [cliHistory]);

  const feedbackCount = storedFeedbacks.length;

  const isSubmitDisabled = isSubmitting || rating === 0;

  return (
    <section id="feedback" aria-label="Feedback">
      <header style={{ marginBottom: '40px' }} className="animate-in">
        <h2 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', color: 'var(--primary-color)', letterSpacing: '2px', textTransform: 'uppercase' }}>
          &lt; feedback /&gt;
        </h2>
        <h3 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: '800', marginTop: '10px' }}>
          Share Your <span className="glow-text-cyan" style={{ color: 'var(--secondary-color)' }}>Feedback</span>
        </h3>
      </header>

      <div className="glass animate-in" style={{ padding: '20px', border: '1px solid var(--border-color)', marginBottom: '40px' }}>
        <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: '12px' }}>
          $ git log --oneline --graph
        </div>
        <ContributionGraph />
      </div>

      <div className="grid-2">
        <article className="glass animate-in delay-1 feedback-terminal-panel">
          <div className="terminal-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MessageSquare size={14} style={{ color: 'var(--primary-color)' }} />
              <span style={{ color: 'var(--text-main)' }}>feedback_terminal.sh</span>
            </div>
            {isAuthenticated && (
              <button onClick={handleLogout} className="feedback-logout-btn">
                <LogOut size={12} /> logout
              </button>
            )}
          </div>

          <div ref={terminalBodyRef} className="terminal-body">
            {terminalLines}
            {authLoading && <TerminalLoader message="Authenticating" />}
            {isSubmitting && <TerminalLoader message="Transmitting feedback" />}
          </div>

          <div className="terminal-footer">
            {!isAuthenticated ? (
              <form onSubmit={handleAuth} className="terminal-input-row">
                <span className="terminal-prompt">&gt;</span>
                <input
                  type="email"
                  value={emailInput}
                  onChange={handleEmailChange}
                  placeholder="Enter your email to authenticate..."
                  autoFocus
                  className="terminal-input"
                />
                <button type="submit" className="feedback-submit-icon">
                  <Shield size={16} />
                </button>
              </form>
            ) : (
              <form onSubmit={handleSubmit} className="terminal-input-row">
                <span className="terminal-prompt">&gt;</span>
                <input
                  type="text"
                  value={comment}
                  onChange={handleCommentChange}
                  placeholder="Type your feedback..."
                  ref={commentInputRef}
                  className="terminal-input"
                />
                <button type="submit" disabled={isSubmitDisabled} className={`feedback-submit-icon ${isSubmitDisabled ? 'disabled' : ''}`}>
                  <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </article>

        <article className="glass animate-in delay-2 feedback-form-panel">
          {isAuthenticated ? (
            <>
              <div>
                <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: '8px' }}>
                  // RATING
                </div>
                <StarRating
                  rating={rating}
                  hoverRating={hoverRating}
                  onRate={setRating}
                  onHover={handleHover}
                  onLeave={handleHoverLeave}
                />
                {rating > 0 && (
                  <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--primary-color)', marginTop: '6px' }}>
                    {rating === 1 && '// Poor experience'}
                    {rating === 2 && '// Below expectations'}
                    {rating === 3 && '// Average experience'}
                    {rating === 4 && '// Great experience'}
                    {rating === 5 && '// Outstanding!'}
                  </div>
                )}
              </div>

              <div>
                <label htmlFor="feedback-comment" style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: '8px', display: 'block' }}>
                  // COMMENT (optional)
                </label>
                <textarea
                  id="feedback-comment"
                  value={comment}
                  onChange={handleCommentChange}
                  placeholder="Share your thoughts about our website..."
                  rows={4}
                  className="feedback-textarea"
                />
              </div>

              <button
                onClick={handleSubmit}
                disabled={isSubmitDisabled}
                className="btn btn-primary feedback-submit-btn"
                style={{ opacity: isSubmitDisabled ? 0.5 : 1, cursor: isSubmitDisabled ? 'not-allowed' : 'pointer' }}
              >
                <Send size={14} /> {isSubmitting ? 'SUBMITTING...' : 'SUBMIT FEEDBACK'}
              </button>

              {submitStatus === 'success' && (
                <div className="feedback-status success">&gt;&gt; Feedback submitted successfully!</div>
              )}
              {submitStatus === 'error' && (
                <div className="feedback-status error">&gt;&gt; Submission failed. Please try again.</div>
              )}
            </>
          ) : (
            <div className="feedback-auth-placeholder">
              <Shield size={48} style={{ color: 'var(--primary-color)', marginBottom: '16px', opacity: 0.5 }} />
              <h4 style={{ fontSize: '1.1rem', marginBottom: '8px', fontFamily: 'var(--font-mono)' }}>
                Authentication Required
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', maxWidth: '300px', margin: '0 auto' }}>
                Enter your email in the terminal to authenticate and submit feedback for our website.
              </p>
            </div>
          )}
        </article>
      </div>

      <article className="glass animate-in delay-3 feedback-testimonials-panel">
        <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: '16px' }}>
          $ cat testimonials.log
          {feedbackCount > 0 && (
            <span style={{ color: 'var(--primary-color)', marginLeft: '8px' }}>
              // {feedbackCount} submitted
            </span>
          )}
        </div>
        {feedbackCount === 0 ? (
          <div className="feedback-empty">
            <p style={{ marginBottom: '8px' }}>No feedback yet.</p>
            <p style={{ fontSize: '0.75rem', opacity: 0.6 }}>Authenticate and submit to be the first!</p>
          </div>
        ) : (
          <div className="feedback-grid">
            {storedFeedbacks.map((fb) => (
              <TestimonialCard key={fb.id} fb={fb} />
            ))}
          </div>
        )}
      </article>
    </section>
  );
}
