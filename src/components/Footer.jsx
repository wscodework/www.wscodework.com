import { useState } from 'react';
import { Shield, ArrowUp, Mail, Check } from 'lucide-react';

function WhatsAppIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [emailCopied, setEmailCopied] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEmailClick = (e) => {
    e.preventDefault();
    const email = 'wscodework@gmail.com';
    const subject = 'Project Inquiry via WS.CodeWork';
    const body = 'Hi WS.CodeWork,\n\nI\'d like to discuss a project.';
    window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`, '_blank');
  };

  const handleEmailCopy = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText('wscodework@gmail.com').then(() => {
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    }).catch(() => {});
  };

  return (
    <footer className="animate-in" style={{
      borderTop: '1px solid rgba(255,255,255,0.05)',
      padding: '40px 5% 30px 5%',
      background: '#040508'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        flexWrap: 'wrap',
        gap: '30px'
      }} className="footer-content">

        {/* JSON Code Footer */}
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#a0aec0' }} className="footer-json">
          <span style={{ color: 'var(--primary-color)' }}>const</span> metadata = &#123;
          <div style={{ paddingLeft: '16px' }}>
            author: <span style={{ color: 'var(--secondary-color)' }}>"WSCodeWork"</span>,
            status: <span style={{ color: 'var(--primary-color)' }}>"available_for_contracts"</span>,
            version: <span style={{ color: '#ffbd2e' }}>"{currentYear}.2.0"</span>,
            license: <span style={{ color: '#ff79c6' }}>"MIT"</span>
          </div>
          &#125;;
        </div>

        {/* Info & links */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }} className="footer-right">
          <div style={{ display: 'flex', gap: '16px', fontSize: '0.85rem', fontFamily: 'var(--font-mono)', alignItems: 'center' }}>
            <a href="https://github.com/wscodework" target="_blank" rel="noreferrer" className="footer-link">// github</a>
            <a href="https://www.linkedin.com/company/wscodework" target="_blank" rel="noreferrer" className="footer-link">// linkedin</a>
            <a href="https://wa.me/923703091791?text=Hi%20WS.CodeWork%2C%0A%0AI%27d%20like%20to%20discuss%20a%20project." target="_blank" rel="noreferrer" className="footer-link" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <WhatsAppIcon size={14} /> // whatsapp
            </a>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=wscodework%40gmail.com&su=Project%20Inquiry%20via%20WS.CodeWork"
              className="footer-link"
              style={{ display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}
              onClick={handleEmailClick}
            >
              <Mail size={14} /> {emailCopied ? '// copied!' : '// email'}
              <span
                onClick={handleEmailCopy}
                title="Copy email"
                style={{ padding: '1px 3px', borderRadius: '3px', background: 'rgba(255,255,255,0.05)', cursor: 'pointer', display: 'inline-flex' }}
              >
                {emailCopied ? <Check size={10} /> : <span style={{ fontSize: '0.6rem' }}>copy</span>}
              </span>
            </a>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            <Shield size={12} />
            <span>Your connection is secure</span>
          </div>

          <button
            onClick={scrollToTop}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--primary-color)',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
              marginTop: '10px',
              transition: 'all 0.3s'
            }}
            className="top-scroll-btn"
          >
            <ArrowUp size={12} /> Back to top
          </button>
        </div>
      </div>

      <div className="footer-copyright" style={{
        textAlign: 'center',
        fontSize: '0.7rem',
        color: 'var(--text-muted)',
        marginTop: '30px',
        fontFamily: 'var(--font-mono)'
      }}>
        &copy; {currentYear} WSCodeWork. All rights reserved. // compiled_successfully
      </div>

      <style>{`
        .footer-link {
          opacity: 0.7;
          transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          position: relative;
        }
        .footer-link::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 0;
          height: 1px;
          background: var(--primary-color);
          transition: width 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        .footer-link:hover {
          color: var(--primary-color);
          opacity: 1;
        }
        .footer-link:hover::after {
          width: 100%;
        }
        .footer-link:nth-child(1) { animation: fadeInUp 0.4s ease both; animation-delay: 0.1s; }
        .footer-link:nth-child(2) { animation: fadeInUp 0.4s ease both; animation-delay: 0.15s; }
        .footer-link:nth-child(3) { animation: fadeInUp 0.4s ease both; animation-delay: 0.2s; }
        .footer-link:nth-child(4) { animation: fadeInUp 0.4s ease both; animation-delay: 0.25s; }
        .top-scroll-btn {
          transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        .top-scroll-btn:hover {
          text-shadow: 0 0 12px var(--primary-color);
          transform: translateY(-2px) scale(1.05);
        }
        .footer-copyright {
          opacity: 0;
          animation: fadeInUp 0.5s ease forwards;
          animation-delay: 0.4s;
        }
        @media (max-width: 600px) {
          .footer-content {
            flex-direction: column !important;
            align-items: flex-start !important;
          }
          .footer-right {
            align-items: flex-start !important;
          }
        }
      `}</style>
    </footer>
  );
}
