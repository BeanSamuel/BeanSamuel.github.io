// macOS-style window title bar, shared with HeroTerminal.
export const TerminalHeader = ({ title }) => (
  <div className="terminal-header">
    <div className="window-controls">
      <div className="control close"></div>
      <div className="control minimize"></div>
      <div className="control maximize"></div>
    </div>
    <div className="window-title">{title}</div>
  </div>
);

const SectionViewer = ({ title, children }) => (
  <div className="terminal-window">
    <TerminalHeader title={`~/portfolio/${title.toLowerCase().replace(/\s+/g, '_')}`} />
    <div className="terminal-body" style={{ padding: '2rem' }}>
      <h2>{title}</h2>
      <div>{children}</div>
    </div>
  </div>
);

export default SectionViewer;
