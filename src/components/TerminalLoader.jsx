export default function TerminalLoader({ message = 'loading_data.exe' }) {
  return (
    <div style={{
      fontFamily: 'var(--font-mono)',
      fontSize: '0.8rem',
      color: 'var(--text-muted)',
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      background: 'rgba(0,0,0,0.2)',
      borderRadius: '8px',
      border: '1px solid rgba(255,255,255,0.05)'
    }}>
      <div style={{ color: 'var(--primary-color)' }}>
        &gt; {message}...
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{
          flex: 1,
          height: '6px',
          background: 'rgba(255,255,255,0.05)',
          borderRadius: '3px',
          overflow: 'hidden'
        }}>
          <div className="loader-bar" style={{
            height: '100%',
            background: 'linear-gradient(90deg, var(--primary-color), var(--secondary-color))',
            borderRadius: '3px'
          }} />
        </div>
        <span style={{ color: 'var(--secondary-color)', minWidth: '40px' }}>...</span>
      </div>
      <style>{`
        @keyframes loaderPulse {
          0% { width: 0%; }
          50% { width: 70%; }
          100% { width: 100%; }
        }
        .loader-bar {
          animation: loaderPulse 1.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
