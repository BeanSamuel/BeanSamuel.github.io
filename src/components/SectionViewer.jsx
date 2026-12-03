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

// Plain section: the terminal frame is reserved for the home-page hero, so it
// stays a single accent instead of a template stamped on every block.
const SectionViewer = ({ title, children }) => (
  <section className="section">
    <h2>{title}</h2>
    {children}
  </section>
);

export default SectionViewer;
