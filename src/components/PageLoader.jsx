import { useState, useEffect } from 'react';

export default function PageLoader() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), 1800);
    const hideTimer = setTimeout(() => setVisible(false), 2400);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className={`page-loader ${fading ? 'page-loader-fade' : ''}`}>
      <div className="page-loader-content">
        {/* Navbar skeleton */}
        <div className="skeleton-nav">
          <div className="skeleton-block skeleton-logo" />
          <div className="skeleton-nav-links">
            <div className="skeleton-block skeleton-link" />
            <div className="skeleton-block skeleton-link" />
            <div className="skeleton-block skeleton-link" />
            <div className="skeleton-block skeleton-link" />
          </div>
        </div>

        {/* Hero skeleton */}
        <div className="skeleton-hero">
          <div className="skeleton-hero-left">
            <div className="skeleton-block skeleton-tag" />
            <div className="skeleton-block skeleton-title" />
            <div className="skeleton-block skeleton-title-short" />
            <div className="skeleton-block skeleton-subtitle" />
            <div className="skeleton-block skeleton-subtitle-short" />
            <div className="skeleton-hero-buttons">
              <div className="skeleton-block skeleton-btn" />
              <div className="skeleton-block skeleton-btn-outline" />
            </div>
          </div>
          <div className="skeleton-hero-right">
            <div className="skeleton-block skeleton-terminal" />
          </div>
        </div>

        {/* Sections skeleton */}
        <div className="skeleton-sections">
          <div className="skeleton-section">
            <div className="skeleton-block skeleton-section-title" />
            <div className="skeleton-section-grid">
              <div className="skeleton-block skeleton-card" />
              <div className="skeleton-block skeleton-card" />
              <div className="skeleton-block skeleton-card" />
            </div>
          </div>
          <div className="skeleton-section">
            <div className="skeleton-block skeleton-section-title" />
            <div className="skeleton-section-row">
              <div className="skeleton-block skeleton-card-wide" />
              <div className="skeleton-block skeleton-card-wide" />
            </div>
          </div>
        </div>

        {/* Loading text */}
        <div className="skeleton-loading-text">
          <span className="skeleton-dot" />
          <span className="skeleton-dot" />
          <span className="skeleton-dot" />
          <span className="skeleton-loading-label">initializing workspace</span>
        </div>
      </div>

      <style>{`
        .page-loader {
          position: fixed;
          inset: 0;
          z-index: 99999;
          background: var(--bg-dark);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: opacity 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94),
                      visibility 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        .page-loader-fade {
          opacity: 0;
          visibility: hidden;
        }

        .page-loader-content {
          width: 90%;
          max-width: 1200px;
          padding: 20px;
        }

        /* Skeleton block base */
        .skeleton-block {
          background: linear-gradient(
            90deg,
            rgba(255, 255, 255, 0.03) 25%,
            rgba(255, 255, 255, 0.08) 50%,
            rgba(255, 255, 255, 0.03) 75%
          );
          background-size: 200% 100%;
          animation: skeletonShimmer 1.8s ease-in-out infinite;
          border-radius: 6px;
          position: relative;
          overflow: hidden;
        }

        .skeleton-block::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(0, 255, 157, 0.03),
            transparent
          );
          animation: skeletonGlow 2.5s ease-in-out infinite;
        }

        @keyframes skeletonShimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }

        @keyframes skeletonGlow {
          0%, 100% { opacity: 0; }
          50% { opacity: 1; }
        }

        /* Blink animation */
        @keyframes skeletonBlink {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 1; }
        }

        /* Navbar skeleton */
        .skeleton-nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 60px;
          padding: 10px 0;
        }

        .skeleton-logo {
          width: 140px;
          height: 14px;
          border-radius: 4px;
          animation-delay: 0s;
        }

        .skeleton-nav-links {
          display: flex;
          gap: 20px;
        }

        .skeleton-link {
          width: 60px;
          height: 10px;
          border-radius: 3px;
        }

        .skeleton-link:nth-child(1) { animation-delay: 0.1s; }
        .skeleton-link:nth-child(2) { animation-delay: 0.2s; }
        .skeleton-link:nth-child(3) { animation-delay: 0.3s; }
        .skeleton-link:nth-child(4) { animation-delay: 0.4s; }

        /* Hero skeleton */
        .skeleton-hero {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
          margin-bottom: 60px;
        }

        .skeleton-hero-left {
          display: flex;
          flex-direction: column;
          gap: 16px;
          padding-top: 20px;
        }

        .skeleton-tag {
          width: 100px;
          height: 10px;
          border-radius: 3px;
          animation-delay: 0.15s;
        }

        .skeleton-title {
          width: 90%;
          height: 32px;
          border-radius: 6px;
          animation-delay: 0.25s;
        }

        .skeleton-title-short {
          width: 60%;
          height: 32px;
          border-radius: 6px;
          animation-delay: 0.35s;
        }

        .skeleton-subtitle {
          width: 80%;
          height: 12px;
          border-radius: 3px;
          animation-delay: 0.45s;
        }

        .skeleton-subtitle-short {
          width: 55%;
          height: 12px;
          border-radius: 3px;
          animation-delay: 0.55s;
        }

        .skeleton-hero-buttons {
          display: flex;
          gap: 12px;
          margin-top: 8px;
        }

        .skeleton-btn {
          width: 140px;
          height: 38px;
          border-radius: 8px;
          animation-delay: 0.65s;
        }

        .skeleton-btn-outline {
          width: 140px;
          height: 38px;
          border-radius: 8px;
          border: 1px solid rgba(0, 255, 157, 0.1);
          animation-delay: 0.75s;
        }

        .skeleton-hero-right {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .skeleton-terminal {
          width: 100%;
          height: 280px;
          border-radius: 12px;
          border: 1px solid rgba(0, 255, 157, 0.08);
          animation-delay: 0.3s;
        }

        /* Sections skeleton */
        .skeleton-sections {
          display: flex;
          flex-direction: column;
          gap: 40px;
        }

        .skeleton-section {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .skeleton-section-title {
          width: 200px;
          height: 20px;
          border-radius: 4px;
          animation-delay: 0.4s;
        }

        .skeleton-section-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .skeleton-card {
          height: 160px;
          border-radius: 12px;
          border: 1px solid rgba(0, 255, 157, 0.06);
          animation-delay: 0.5s;
        }

        .skeleton-card:nth-child(2) { animation-delay: 0.6s; }
        .skeleton-card:nth-child(3) { animation-delay: 0.7s; }

        .skeleton-section-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .skeleton-card-wide {
          height: 120px;
          border-radius: 12px;
          border: 1px solid rgba(0, 255, 157, 0.06);
        }

        .skeleton-card-wide:nth-child(2) { animation-delay: 0.1s; }

        /* Loading text */
        .skeleton-loading-text {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          margin-top: 40px;
          font-family: var(--font-mono);
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .skeleton-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: var(--primary-color);
          animation: skeletonBlink 1.4s ease-in-out infinite;
        }

        .skeleton-dot:nth-child(2) { animation-delay: 0.2s; }
        .skeleton-dot:nth-child(3) { animation-delay: 0.4s; }

        .skeleton-loading-label {
          margin-left: 8px;
          letter-spacing: 2px;
          text-transform: uppercase;
          font-size: 0.65rem;
        }

        /* Responsive */
        @media (max-width: 900px) {
          .skeleton-hero {
            grid-template-columns: 1fr;
          }

          .skeleton-hero-right {
            display: none;
          }

          .skeleton-section-grid {
            grid-template-columns: 1fr;
          }

          .skeleton-section-row {
            grid-template-columns: 1fr;
          }

          .skeleton-nav-links {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
