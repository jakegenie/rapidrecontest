import { NavLink, Outlet } from 'react-router-dom';
import './Layout.css';

export default function Layout() {
  return (
    <div className="layout">
      <nav className="top-nav">
        <div className="nav-links">
          <NavLink to="/overview" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Overview</NavLink>
          <NavLink to="/details" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Details view</NavLink>
          <NavLink to="/approvals" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Approvals</NavLink>
          <NavLink to="/forms" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Forms</NavLink>
          <span className="nav-link disabled">Vendors</span>
          <span className="nav-link disabled">Reports</span>
          <span className="nav-link disabled">Integrations</span>
          <span className="nav-link disabled">Setup</span>
          <NavLink to="/arbitrations" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Arbitrations</NavLink>
          <span className="nav-link disabled">Help</span>
        </div>
        <div className="nav-actions">
          <button className="nav-icon" title="Search">&#128269;</button>
          <button className="nav-icon" title="Settings">&#9881;</button>
        </div>
      </nav>
      <div className="main-content">
        <Outlet />
      </div>
      <footer className="app-footer">
        <span>Version 1.0.0</span>
        <span>&copy; 2026 ReconTool</span>
      </footer>
    </div>
  );
}
