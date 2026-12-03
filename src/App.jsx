import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Experience from './pages/Experience';
import Projects from './pages/Projects';
import Research from './pages/Research';
import Competitive from './pages/Competitive';
import Playground from './pages/Playground';
import { personalInfo } from './data/resumeData';

function App() {
  return (
    <HashRouter>
      <div className="container">
        
        {/* Navigation Tabs */}
        <Navbar />

        {/* Page Routing */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/research" element={<Research />} />
          <Route path="/competitive" element={<Competitive />} />
          <Route path="/playground" element={<Playground />} />
          <Route path="/playground/:game" element={<Playground />} />

          {/* Old URLs, kept so existing links and bookmarks still land. */}
          <Route path="/publications" element={<Navigate to="/research" replace />} />
          <Route path="/snake" element={<Navigate to="/playground/snake" replace />} />
          <Route path="/fps" element={<Navigate to="/playground/fps" replace />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        {/* Footer */}
        <footer style={{
          marginTop: '4rem',
          paddingTop: '1.5rem',
          borderTop: '1px solid var(--border-color)',
          fontFamily: 'var(--font-mono)',
          color: 'var(--text-dim)',
          fontSize: '0.8rem',
          display: 'flex',
          justifyContent: 'space-between',
          gap: '1rem',
          flexWrap: 'wrap',
        }}>
          <span>© {new Date().getFullYear()} {personalInfo.name}</span>
          <span style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
            <a href={`https://github.com/${personalInfo.github}`} target="_blank" rel="noopener noreferrer">
              github.com/{personalInfo.github}
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </span>
        </footer>

      </div>
    </HashRouter>
  );
}

export default App;
