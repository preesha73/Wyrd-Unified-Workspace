
import { NavLink } from 'react-router-dom';
import { X } from 'lucide-react';

import {
  getVisibleNavigation,
  resourceNavigation,
  roles,
} from '../data/navigation';

export default function Sidebar({
  role,
  mobileOpen,
  onClose,
}) {
  const items = getVisibleNavigation(role);
  const user = roles[role];

  function renderNavItem(item) {
    const Icon = item.icon;

    return (
      <NavLink
        key={item.id}
        to={item.path}
        end={item.path === '/'}
        onClick={onClose}
        className={({ isActive }) =>
          `nav-item ${isActive ? 'nav-item--active' : ''}`
        }
      >
        <Icon size={18} aria-hidden="true" />
        <span>{item.label}</span>
      </NavLink>
    );
  }

  return (
    <aside
      id="workspace-sidebar"
      className={`sidebar ${
        mobileOpen ? 'sidebar--open' : ''
      }`}
    >
      <div className="sidebar-brand">
        <NavLink
          to="/"
          className="brand-link"
          onClick={onClose}
        >
          <img
            src="/nexus.svg"
            alt=""
            className="brand-logo"
          />

          <div>
            <span className="brand-name">nexus.</span>
            <span className="brand-caption">
              Studio workspace
            </span>
          </div>
        </NavLink>

        <button
          className="sidebar-close"
          aria-label="Close navigation"
          onClick={onClose}
        >
          <X size={20} />
        </button>
      </div>

      <div className="sidebar-content">
        <div className="sidebar-section">
          <span className="sidebar-label">
            WORKSPACE
          </span>

          <nav aria-label="Main navigation">
            {items.map(renderNavItem)}
          </nav>
        </div>

        <div className="sidebar-section sidebar-resources">
          <span className="sidebar-label">
            RESOURCES
          </span>

          <nav aria-label="Resources">
            {resourceNavigation.map(renderNavItem)}
          </nav>
        </div>
      </div>

      <div className="sidebar-footer">
        <div className="user-avatar">
          {user.initials}
        </div>

        <div className="sidebar-user">
          <strong>{user.name}</strong>
          <span>{user.label}</span>
        </div>
      </div>
    </aside>
  );
}
