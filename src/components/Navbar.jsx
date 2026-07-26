import { useState, useEffect } from 'react';
import { Terminal, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [screenSize, setScreenSize] = useState('desktop');

  const navLinks = [
    { label: '// home',     id: 'hero' },
    { label: '// about',    id: 'about' },
    { label: '// skills',   id: 'skills' },
    { label: '// work',     id: 'projects' },
    { label: '// services', id: 'services' },
    { label: '// journey',  id: 'roadmap' },
    { label: '// contact',  id: 'contact' },
    { label: '// feedback', id: 'feedback' },
  ];

  useEffect(() => {
    const checkScreen = () => {
      const w = window.innerWidth;
      if (w <= 480) setScreenSize('xs');
      else if (w <= 640) setScreenSize('sm');
      else if (w <= 900) setScreenSize('md');
      else setScreenSize('desktop');
    };
    checkScreen();
    window.addEventListener('resize', checkScreen);
    return () => window.removeEventListener('resize', checkScreen);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      const sections = navLinks.map(link => document.getElementById(link.id));
      const scrollPosition = window.scrollY + 150;
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && scrollPosition >= section.offsetTop) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const isMobile = screenSize !== 'desktop';
  const isXS = screenSize === 'xs';
  const isSM = screenSize === 'sm';
  const isMD = screenSize === 'md';

  const navPadding = isXS ? '6px 12px' : isSM ? '8px 16px' : isMD ? '8px 20px' : '10px 30px';
  const navMaxWidth = isXS ? '96%' : isSM ? '94%' : '90%';
  const logoSize = isXS ? 14 : isSM ? 16 : 20;
  const logoFontSize = isXS ? '0.7rem' : isSM ? '0.8rem' : '0.9rem';
  const navFontSize = isXS ? '0.65rem' : isSM ? '0.72rem' : isMD ? '0.78rem' : '0.9rem';
  const navGap = isXS ? '4px' : isSM ? '8px' : isMD ? '14px' : '24px';
  const navBorderRadius = isXS ? '30px' : isSM ? '36px' : '50px';
  const navItemPadding = isXS ? '2px 4px' : isSM ? '3px 6px' : '4px 8px';

  return (
    <nav
      className="liquid-navbar"
      style={{
        backdropFilter: isScrolled ? 'blur(20px)' : 'blur(10px)',
        padding: navPadding,
        maxWidth: navMaxWidth,
        borderRadius: navBorderRadius,
        width: navMaxWidth,
      }}
    >
      {/* Logo */}
      <div
        className="nav-logo"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: isXS ? '4px' : '8px',
          cursor: 'pointer',
          fontFamily: 'var(--font-mono)',
          flexShrink: 0,
        }}
        onClick={() => scrollTo('hero')}
      >
        <Terminal size={logoSize} style={{ color: 'var(--primary-color)' }} />
        <span style={{ fontWeight: '800', letterSpacing: '0.5px', fontSize: logoFontSize }}>
          &lt;<span style={{ color: 'var(--primary-color)' }}>WS</span>
          {!isXS && <span style={{ color: 'var(--secondary-color)' }}>.CodeWork</span>}
          {isXS && <span style={{ color: 'var(--secondary-color)' }}>.</span>}
          {' /&gt;'}
        </span>
      </div>

      {/* Desktop Nav */}
      {!isMobile && (
        <ul style={{ display: 'flex', listStyle: 'none', gap: navGap, alignItems: 'center', margin: 0, padding: 0 }} className="desktop-nav">
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => scrollTo(link.id)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-mono)',
                  fontSize: navFontSize,
                  color: activeSection === link.id ? 'var(--primary-color)' : 'var(--text-main)',
                  transition: 'all 0.3s ease',
                  position: 'relative',
                  padding: navItemPadding,
                  opacity: activeSection === link.id ? 1 : 0.75,
                  whiteSpace: 'nowrap',
                }}
                className="nav-btn"
              >
                {link.label}
                {activeSection === link.id && (
                  <span
                    style={{
                      position: 'absolute',
                      bottom: '-4px',
                      left: '4px',
                      right: '4px',
                      height: '2px',
                      backgroundColor: 'var(--primary-color)',
                      boxShadow: 'var(--glow-shadow)',
                      borderRadius: '2px',
                    }}
                  />
                )}
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Mobile Toggle */}
      {isMobile && (
        <div className="mobile-toggle">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-main)', padding: '4px' }}
          >
            {mobileMenuOpen ? <X size={isXS ? 18 : 22} /> : <Menu size={isXS ? 18 : 22} />}
          </button>
        </div>
      )}

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && isMobile && (
        <div className="mobile-menu">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontFamily: 'var(--font-mono)',
                fontSize: isXS ? '0.85rem' : '0.95rem',
                color: activeSection === link.id ? 'var(--primary-color)' : 'var(--text-main)',
                textAlign: 'left',
                padding: isXS ? '8px 0' : '10px 0',
                borderBottom: '1px solid rgba(255,255,255,0.04)',
              }}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}

      <style>{`
        .nav-btn {
          transition: all 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94) !important;
        }
        .nav-btn:hover {
          color: var(--primary-color) !important;
          opacity: 1 !important;
          text-shadow: 0 0 10px rgba(0, 255, 157, 0.4);
        }
        .mobile-menu {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: rgba(8,12,24,0.97);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255,255,255,0.06);
          padding: 12px 5%;
          display: flex;
          flex-direction: column;
          gap: 4px;
          animation: slideDown 0.25s ease both;
          z-index: 999;
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </nav>
  );
}
