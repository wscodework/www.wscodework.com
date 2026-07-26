import { useState } from 'react';
import { Play, RotateCcw, ShieldAlert, Sparkles, Terminal, Mail, Check } from 'lucide-react';

function WhatsAppIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

const DEFAULT_CSS = `:root {
  --primary-color: #00ff9d;
  --secondary-color: #00f0ff;
  --bg-dark: #07080d;
  --bg-card: #0f111a;
  --liquid-blur: blur(16px);
}`;

export default function Hero() {
  const [code, setCode] = useState(DEFAULT_CSS);
  const [terminalLogs, setTerminalLogs] = useState([
    'System ready. Edit variables above and click [COMPILE & RUN] to change the site colors.',
  ]);
  const [isCompiling, setIsCompiling] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const handleEmailClick = (e) => {
    e.preventDefault();
    const email = 'wscodework@gmail.com';
    const subject = 'Project Inquiry via WSCodeWork';
    const body = 'Hi WSCodeWork,\n\nI\'d like to discuss a project.';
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

  const handleCompile = () => {
    setIsCompiling(true);
    setTerminalLogs(prev => [...prev, '> init theme_compilation.sh', '>> parsing stylesheet...']);

    setTimeout(() => {
      try {
        // Parse the code for CSS custom properties
        const varRegex = /--([\w-]+)\s*:\s*([^;}\n]+)/g;
        let match;
        let count = 0;

        while ((match = varRegex.exec(code)) !== null) {
          const varName = `--${match[1].trim()}`;
          const varValue = match[2].trim();
          document.documentElement.style.setProperty(varName, varValue);
          count++;
        }

        setTerminalLogs(prev => [
          ...prev,
          `>> compilation successful. injected ${count} custom tokens.`,
          `>> system state: ACTIVE [${new Date().toLocaleTimeString()}]`
        ]);
      } catch (err) {
        setTerminalLogs(prev => [...prev, `>> Error: compilation failed: ${err.message}`]);
      } finally {
        setIsCompiling(false);
      }
    }, 800);
  };

  const handleReset = () => {
    setCode(DEFAULT_CSS);
    // Reset properties to default
    const defaults = {
      '--primary-color': '#00ff9d',
      '--secondary-color': '#00f0ff',
      '--bg-dark': '#07080d',
      '--bg-card': '#0f111a',
      '--liquid-blur': 'blur(16px)',
    };
    Object.entries(defaults).forEach(([key, val]) => {
      document.documentElement.style.setProperty(key, val);
    });
    setTerminalLogs([
      '>> System rolled back to baseline config.',
      'System ready. Edit variables above and click [COMPILE & RUN] to change the site colors.'
    ]);
  };

  return (
    <section id="hero" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '140px' }}>
      <div className="grid-2" style={{ width: '100%' }}>
        {/* Left Info Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            backgroundColor: 'rgba(0, 255, 157, 0.1)',
            border: '1px solid var(--border-color)',
            padding: '6px 12px',
            borderRadius: '20px',
            width: 'fit-content',
            fontSize: '0.85rem',
            fontFamily: 'var(--font-mono)',
            color: 'var(--primary-color)'
          }}>
            <Sparkles size={14} />
            <span>AVAILABLE FOR NEW PROJECTS</span>
          </div>

          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', fontWeight: '800', lineHeight: '1.1', fontFamily: 'var(--font-sans)' }}>
            We Build Software <span className="glow-text" style={{ color: 'var(--primary-color)' }}>That Works</span> For You.
          </h1>

          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '500px' }}>
            We build custom software, update existing apps, and help businesses solve tech challenges — all in plain language. Try customizing the theme colors on the right!
          </p>

          <div style={{ display: 'flex', gap: '16px', marginTop: '10px', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
              &lt; Let's Talk /&gt;
            </button>
            <button className="btn" onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}>
              // see our work
            </button>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=wscodework%40gmail.com&su=Project%20Inquiry%20via%20WSCodeWork"
              className="btn email-cta"
              style={{ display: 'flex', alignItems: 'center', gap: '6px', textDecoration: 'none' }}
              onClick={handleEmailClick}
            >
              <Mail size={16} /> {emailCopied ? '// copied!' : '// email us'}
              <span
                onClick={handleEmailCopy}
                title="Copy email to clipboard"
                style={{ marginLeft: '4px', padding: '2px 4px', borderRadius: '3px', background: 'rgba(255,255,255,0.05)', cursor: 'pointer', display: 'inline-flex' }}
              >
                {emailCopied ? <Check size={12} /> : <span style={{ fontSize: '0.65rem' }}>copy</span>}
              </span>
            </a>
            <a
              href="https://wa.me/923703091791?text=Hi%20WS.CodeWork%2C%0A%0AI%27d%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noreferrer"
              className="btn whatsapp-cta"
              style={{ display: 'flex', alignItems: 'center', gap: '6px', textDecoration: 'none' }}
            >
              <WhatsAppIcon size={16} /> // whatsapp
            </a>
          </div>
        </div>

        {/* Right Code Compiler Panel */}
        <div className="glass" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>
              <Terminal size={16} style={{ color: 'var(--secondary-color)' }} />
              <span>theme_config.css</span>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={handleCompile}
                disabled={isCompiling}
                className="compiler-btn"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  backgroundColor: 'rgba(0, 255, 157, 0.15)',
                  border: '1px solid var(--primary-color)',
                  color: 'var(--primary-color)',
                  padding: '6px 12px',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8rem',
                  fontWeight: '600',
                  boxShadow: '0 0 10px rgba(0, 255, 157, 0.1)',
                  transition: 'all 0.3s ease'
                }}
              >
                <Play size={12} fill="var(--primary-color)" />
                {isCompiling ? 'COMPILING...' : 'COMPILE & RUN'}
              </button>
              <button
                onClick={handleReset}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: 'var(--text-main)',
                  width: '32px',
                  height: '32px',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                title="Reset Theme"
              >
                <RotateCcw size={14} />
              </button>
            </div>
          </div>

          {/* Text Area styling like an IDE */}
          <div style={{ position: 'relative' }}>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              style={{
                width: '100%',
                height: '180px',
                background: 'rgba(0,0,0,0.4)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                borderRadius: '6px',
                color: '#6df0ff',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.9rem',
                padding: '12px',
                resize: 'none',
                outline: 'none',
                lineHeight: '1.5',
              }}
            />
          </div>

          {/* Output log */}
          <div style={{
            background: '#040508',
            border: '1px solid rgba(255,255,255,0.05)',
            borderRadius: '6px',
            padding: '10px 14px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            height: '100px',
            overflowY: 'auto',
            color: '#a0aec0',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px'
          }}>
            {terminalLogs.map((log, idx) => (
              <div key={idx} style={{
                color: log.startsWith('>> Error') ? '#ff4d4d' : log.startsWith('>> compilation successful') ? 'var(--primary-color)' : '#a0aec0'
              }}>
                {log}
              </div>
            ))}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <ShieldAlert size={12} />
            <span>Refresh the page to reset colors.</span>
          </div>
        </div>
      </div>

      <style>{`
        .compiler-btn {
          transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94) !important;
        }
        .compiler-btn:hover {
          background-color: var(--primary-color) !important;
          color: var(--bg-dark) !important;
          box-shadow: var(--glow-shadow) !important;
          transform: translateY(-1px);
        }
        .email-cta {
          transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94) !important;
        }
        .email-cta:hover {
          border-color: var(--secondary-color) !important;
          color: var(--secondary-color) !important;
          box-shadow: 0 0 16px rgba(0, 240, 255, 0.15) !important;
        }
        .whatsapp-cta {
          transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94) !important;
        }
        .whatsapp-cta:hover {
          border-color: #25d366 !important;
          color: #25d366 !important;
          box-shadow: 0 0 16px rgba(37, 211, 102, 0.25) !important;
        }
      `}</style>
    </section>
  );
}
