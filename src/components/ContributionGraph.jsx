import { useState, useEffect, useRef } from 'react';

const WEEKS = 52;
const DAYS = 7;
const CELL = 11;
const GAP = 3;
const TOTAL = WEEKS * DAYS;
const SNAKE_LEN = 7;
const FILL_SPEED = 3.2;

function generateActivity() {
  const data = [];
  for (let i = 0; i < TOTAL; i++) {
    const rand = Math.random();
    let level = 0;
    if (rand > 0.72) level = 1;
    if (rand > 0.84) level = 2;
    if (rand > 0.92) level = 3;
    if (rand > 0.97) level = 4;
    data.push(level);
  }
  return data;
}

const LEVELS = [
  'rgba(255,255,255,0.04)',
  'rgba(0,255,157,0.15)',
  'rgba(0,255,157,0.35)',
  'rgba(0,255,157,0.6)',
  'rgba(0,255,157,0.9)',
];

const MONTH_LABELS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

function buildSerpentinePath() {
  const path = [];
  for (let w = 0; w < WEEKS; w++) {
    if (w % 2 === 0) {
      for (let d = 0; d < DAYS; d++) path.push(w * DAYS + d);
    } else {
      for (let d = DAYS - 1; d >= 0; d--) path.push(w * DAYS + d);
    }
  }
  return path;
}

const SERPENTINE_PATH = buildSerpentinePath();

export default function ContributionGraph() {
  const [visible, setVisible] = useState(false);
  const [activity] = useState(generateActivity);
  const [revealCount, setRevealCount] = useState(0);
  const containerRef = useRef(null);
  const trailRef = useRef([]);
  const rafRef = useRef(null);
  const lastTimeRef = useRef(0);
  const fillAccRef = useRef(0);
  const snakeIdxRef = useRef(0);
  const snakePhaseRef = useRef('fill');
  const pulseRef = useRef(0);
  const mountedRef = useRef(true);
  const cellsArrayRef = useRef([]);

  // Observe visibility
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !visible) {
          setVisible(true);
        }
      },
      { threshold: 0.2 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [visible]);

  // Cache cell elements
  useEffect(() => {
    if (!visible || !containerRef.current) return;
    cellsArrayRef.current = Array.from(containerRef.current.querySelectorAll('[data-idx]'));
  }, [visible]);

  // Main animation loop
  useEffect(() => {
    if (!visible) return;
    mountedRef.current = true;

    const tick = (now) => {
      if (!mountedRef.current) return;
      const dt = now - (lastTimeRef.current || now);
      lastTimeRef.current = now;
      pulseRef.current += dt * 0.004;

      const cells = cellsArrayRef.current;
      if (!cells || cells.length < TOTAL) {
        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      // --- Fill phase ---
      if (snakePhaseRef.current === 'fill') {
        fillAccRef.current += dt * FILL_SPEED;
        const newCount = Math.min(Math.floor(fillAccRef.current), TOTAL);
        if (newCount !== revealCount) {
          setRevealCount(newCount);
        }
        // Update filled cells directly for smoothness
        for (let i = 0; i < newCount && i < TOTAL; i++) {
          const el = cells[i];
          if (el && el.dataset.state !== 'filled') {
            const level = activity[i];
            el.style.background = LEVELS[level];
            el.style.borderColor = 'rgba(255,255,255,0.03)';
            el.style.boxShadow = 'none';
            el.style.transition = 'none';
            el.dataset.state = 'filled';
          }
        }
        if (newCount >= TOTAL) {
          snakePhaseRef.current = 'snake';
          snakeIdxRef.current = 0;
          trailRef.current = [];
          for (let i = 0; i < TOTAL; i++) {
            if (cells[i]) cells[i].dataset.state = 'filled';
          }
        }
        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      // --- Snake phase ---
      const trail = trailRef.current;
      const headIdx = SERPENTINE_PATH[snakeIdxRef.current % TOTAL];

      // Advance trail
      trail.push(headIdx);
      if (trail.length > SNAKE_LEN) trail.shift();

      const glow = 0.6 + Math.sin(pulseRef.current) * 0.35;

      // Reset all cells to their base filled state first
      for (let i = 0; i < TOTAL; i++) {
        const el = cells[i];
        if (!el || el.dataset.state === 'filling') continue;
        if (!trail.includes(i)) {
          const level = activity[i];
          el.style.background = LEVELS[level];
          el.style.boxShadow = 'none';
          el.style.borderColor = 'rgba(255,255,255,0.03)';
          el.style.transition = 'background 0.4s ease, box-shadow 0.4s ease, border-color 0.4s ease';
        }
      }

      // Draw trail
      for (let t = 0; t < trail.length; t++) {
        const el = cells[trail[t]];
        if (!el) continue;
        const isHead = t === trail.length - 1;
        const ratio = t / SNAKE_LEN;

        if (isHead) {
          el.style.background = `rgba(0,255,157,${glow})`;
          el.style.boxShadow = `0 0 8px rgba(0,255,157,${glow * 0.8}), 0 0 16px rgba(0,255,157,${glow * 0.35}), 0 0 28px rgba(0,255,157,${glow * 0.12})`;
          el.style.borderColor = `rgba(0,255,157,${glow * 0.9})`;
          el.style.transition = 'none';
        } else {
          const op = 0.15 + ratio * 0.45;
          el.style.background = `rgba(0,255,157,${op})`;
          el.style.boxShadow = `0 0 ${4 + ratio * 6}px rgba(0,255,157,${op * 0.4})`;
          el.style.borderColor = `rgba(0,255,157,${op * 0.3})`;
          el.style.transition = 'none';
        }
      }

      snakeIdxRef.current = (snakeIdxRef.current + 1) % TOTAL;
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      mountedRef.current = false;
      cancelAnimationFrame(rafRef.current);
    };
  }, [visible, activity, revealCount]);

  const totalContribs = activity.reduce((a, b) => a + b, 0);

  return (
    <div ref={containerRef} style={{ fontFamily: 'var(--font-mono)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
          {totalContribs} contributions in the last year
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <span style={{ fontSize: '0.6rem', color: 'var(--text-muted)', marginRight: '4px' }}>Less</span>
          {LEVELS.map((c, i) => (
            <div key={i} style={{ width: '10px', height: '10px', borderRadius: '2px', background: c, border: '1px solid rgba(255,255,255,0.04)' }} />
          ))}
          <span style={{ fontSize: '0.6rem', color: 'var(--text-muted)', marginLeft: '4px' }}>More</span>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '2px', overflowX: 'auto', paddingBottom: '4px' }}>
        {/* Day labels */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: `${GAP}px`, marginRight: '4px', paddingTop: '18px' }}>
          {['','Mon','','Wed','','Fri',''].map((label, i) => (
            <div key={i} style={{ height: `${CELL}px`, fontSize: '0.55rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', lineHeight: 1 }}>
              {label}
            </div>
          ))}
        </div>

        {/* Weeks grid */}
        <div style={{ display: 'flex', gap: `${GAP}px` }}>
          {Array.from({ length: WEEKS }).map((_, week) => (
            <div key={week} style={{ display: 'flex', flexDirection: 'column', gap: `${GAP}px`, position: 'relative' }}>
              {week % 4 === 0 && (
                <div style={{ position: 'absolute', top: '-16px', left: 0, fontSize: '0.5rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                  {MONTH_LABELS[Math.floor(week / 4.33)] || ''}
                </div>
              )}
              {Array.from({ length: DAYS }).map((_, day) => (
                <div
                  key={day}
                  data-idx={week * DAYS + day}
                  title={`${activity[week * DAYS + day]} contributions`}
                  style={{
                    width: `${CELL}px`,
                    height: `${CELL}px`,
                    borderRadius: '2px',
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,255,255,0.03)',
                    cursor: 'default',
                  }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
