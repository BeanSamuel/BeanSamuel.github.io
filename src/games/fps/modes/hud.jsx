import { SW, SH } from '../engine/geometry';

// DOM pieces every FPS mode draws around its canvas.

export const HudBar = ({ children }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem', fontFamily: 'var(--font-mono)', fontSize: '0.88rem' }}>
    {children}
  </div>
);

// "LABEL value[suffix]" — label and suffix dimmed, value tinted.
export const Stat = ({ label, color, suffix, children }) => (
  <span>
    <span style={{ color: 'var(--text-dim)' }}>{label} </span>
    <span style={{ color }}>{children}</span>
    {suffix && <span style={{ color: 'var(--text-dim)' }}>{suffix}</span>}
  </span>
);

export const HpStat = ({ hp }) => (
  <Stat label="HP" color={hp > 50 ? '#27c93f' : hp > 25 ? '#ffbd2e' : '#ff5f56'}>{hp}</Stat>
);

export const AmmoStat = ({ label, ammo, reserve, reloading }) => (
  <Stat label={label} color={reloading ? '#ffbd2e' : 'var(--accent-primary)'} suffix={` / ${reserve}`}>
    {reloading ? '--' : ammo}
  </Stat>
);

// Canvas plus whatever overlays it (the pause menu), centred.
export const GameCanvas = ({ canvasRef, overlay, ...pointerHandlers }) => (
  <div style={{ textAlign: 'center' }}>
    <div style={{ position: 'relative', display: 'inline-block', maxWidth: '100%' }}>
      <canvas
        ref={canvasRef} width={SW} height={SH}
        onContextMenu={(e) => e.preventDefault()}
        style={{ border: '1px solid var(--border-color)', borderRadius: '4px', maxWidth: '100%', display: 'block', margin: '0 auto', cursor: 'crosshair', touchAction: 'none' }}
        {...pointerHandlers}
      />
      {overlay}
    </div>
  </div>
);

export const Hint = ({ sub, children }) => (
  <p style={{ textAlign: 'center', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)', fontSize: sub ? '0.75rem' : '0.78rem', marginTop: sub ? '0.4rem' : '1.2rem' }}>
    {children}
  </p>
);

export const BigButton = ({ onClick, children }) => (
  <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
    <button onClick={onClick} className="cyber-btn" style={{ fontSize: '0.95rem', padding: '0.75rem 2rem' }}>
      {children}
    </button>
  </div>
);
