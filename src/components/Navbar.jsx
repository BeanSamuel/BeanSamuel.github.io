import { NavLink } from 'react-router-dom';

const tabs = [
  { path: '/',            label: 'Home' },
  { path: '/experience',  label: 'Experience' },
  { path: '/projects',    label: 'Projects' },
  { path: '/research',    label: 'Research' },
  { path: '/competitive', label: 'Competitive' },
  // Real static page outside the SPA (public/tools/), so it's a plain link,
  // not a router route — absolute path lands right regardless of the hash.
  { path: '/tools/',      label: 'Tools', external: true },
  { path: '/playground',  label: 'Playground' },
];

const tabStyle = (isActive) => ({
  padding: '0.4rem 0.75rem',
  fontSize: '0.9rem',
  textDecoration: 'none',
  color: isActive ? 'var(--accent-primary)' : 'var(--text-dim)',
  background: isActive ? 'var(--accent-soft)' : 'transparent',
  borderRadius: '4px',
  transition: 'color var(--ease), background-color var(--ease)',
  whiteSpace: 'nowrap',
});

const Navbar = () => (
  <nav style={{
    display: 'flex',
    alignItems: 'center',
    gap: '0.15rem',
    padding: '0.6rem 0',
    borderBottom: '1px solid var(--border-color)',
    marginBottom: '2.5rem',
    flexWrap: 'wrap',
  }}>
    {tabs.map((tab) =>
      tab.external ? (
        <a key={tab.path} href={tab.path} style={tabStyle(false)}>
          {tab.label}
        </a>
      ) : (
        <NavLink
          key={tab.path}
          to={tab.path}
          end={tab.path === '/'}
          style={({ isActive }) => tabStyle(isActive)}
        >
          {tab.label}
        </NavLink>
      )
    )}
  </nav>
);

export default Navbar;
