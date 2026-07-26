import { useState } from 'react';
import { AppWindow, Database, Cpu, FileCode, CheckCircle2 } from 'lucide-react';

const SERVICES_DATA = [
  {
    tabName: "custom_software.jsx",
    icon: <AppWindow size={16} style={{ color: '#00f0ff' }} />,
    title: "Custom Software Development",
    header: "// Software built around your business",
    details: [
      "Web apps, dashboards, and tools designed specifically for your business needs.",
      "From idea to launch — we handle design, development, and testing.",
      "Built to work on phones, tablets, and computers.",
      "Clean, reliable code that's easy to update later."
    ],
    techStack: "React, Node.js, Next.js, PostgreSQL, MongoDB",
    deliverable: "Your custom application"
  },
  {
    tabName: "maintenance.go",
    icon: <Database size={16} style={{ color: '#00ff9d' }} />,
    title: "Software Updates & Maintenance",
    header: "// Keeping your software running smoothly",
    details: [
      "Fix bugs, improve speed, and update features in your existing apps.",
      "Upgrade old systems to work with modern tools and security standards.",
      "Regular check-ups to prevent problems before they happen.",
      "Add new features as your business grows."
    ],
    techStack: "Bug fixes, upgrades, performance tuning, security updates",
    deliverable: "Updated & improved app"
  },
  {
    tabName: "consulting.yaml",
    icon: <Cpu size={16} style={{ color: '#ffbd2e' }} />,
    title: "Tech Consulting & Support",
    header: "// Clear answers to tech questions",
    details: [
      "Not sure what technology to use? We'll guide you in plain language.",
      "Review your current systems and suggest practical improvements.",
      "Help your team make better tech decisions.",
      "Ongoing support when you need a trusted tech advisor."
    ],
    techStack: "Strategy, audits, guidance, training",
    deliverable: "A clear action plan"
  }
];

export default function Services() {
  const [activeTab, setActiveTab] = useState(0);
  const currentService = SERVICES_DATA[activeTab];

  return (
    <section id="services">
      <div style={{ marginBottom: '40px' }} className="animate-in">
        <h2 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', color: 'var(--primary-color)', letterSpacing: '2px', textTransform: 'uppercase' }}>
          &lt; services /&gt;
        </h2>
        <h3 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: '800', marginTop: '10px' }}>
          How We Can <span className="glow-text-cyan" style={{ color: 'var(--secondary-color)' }}>Help</span>
        </h3>
      </div>

      {/* VS Code styled services viewer */}
      <div className="glass vscode-container animate-in delay-1" style={{ border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', height: '420px', overflow: 'hidden' }}>
        {/* Editor tabs */}
        <div style={{
          display: 'flex',
          background: 'rgba(0, 0, 0, 0.4)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
          overflowX: 'auto',
          scrollbarWidth: 'none'
        }}>
          {SERVICES_DATA.map((service, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(idx)}
              className={`tab-button ${activeTab === idx ? 'active-tab' : ''}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 20px',
                background: activeTab === idx ? 'var(--bg-card)' : 'transparent',
                border: 'none',
                borderRight: '1px solid rgba(255, 255, 255, 0.05)',
                color: activeTab === idx ? 'var(--text-main)' : 'var(--text-muted)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.85rem',
                cursor: 'pointer',
                transition: 'all 0.3s',
                position: 'relative'
              }}
            >
              {service.icon}
              <span>{service.tabName}</span>
              {activeTab === idx && (
                <span style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '2px',
                  background: 'var(--secondary-color)'
                }} />
              )}
            </button>
          ))}
        </div>

        {/* Editor Body */}
        <div style={{ flex: 1, padding: '30px', display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '30px', background: 'rgba(0,0,0,0.1)' }} className="editor-body">
          {/* Code panel */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', fontFamily: 'var(--font-mono)' }}>
            <div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '4px' }}>// {currentService.title}</div>
              <div style={{ color: '#ff79c6', fontSize: '0.9rem' }}>{currentService.header}</div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {currentService.details.map((detail, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.9rem' }}>
                  <CheckCircle2 size={16} style={{ color: 'var(--primary-color)', marginTop: '3px', flexShrink: 0 }} />
                  <span style={{ color: 'var(--text-main)' }}>{detail}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Metadata/Result panel */}
          <div className="glass" style={{ padding: '20px', background: 'rgba(0,0,0,0.2)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', border: '1px solid rgba(255,255,255,0.05)' }}>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '10px' }}>[WHAT WE USE]</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.85rem' }}>
                <div>
                  <span style={{ color: '#ff79c6' }}>const</span> techStack = [
                  <div style={{ paddingLeft: '16px', color: 'var(--secondary-color)' }}>"{currentService.techStack}"</div>
                  ];
                </div>
                <div>
                  <span style={{ color: '#ff79c6' }}>const</span> output = <span style={{ color: 'var(--primary-color)' }}>"{currentService.deliverable}"</span>;
                </div>
              </div>
            </div>
            
            <button 
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              className="btn btn-primary" 
              style={{ width: '100%', justifyContent: 'center', fontSize: '0.8rem' }}
            >
              <FileCode size={14} /> // start a project
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .tab-button {
          transition: all 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94) !important;
        }
        .tab-button:hover {
          background: rgba(255, 255, 255, 0.02);
          color: var(--text-main);
        }
        .active-tab {
          background: var(--bg-card) !important;
          color: var(--text-main) !important;
        }
        @media (max-width: 800px) {
          .editor-body {
            grid-template-columns: 1fr !important;
            height: auto;
            gap: 20px;
          }
          .vscode-container {
            height: auto !important;
          }
        }
      `}</style>
    </section>
  );
}
