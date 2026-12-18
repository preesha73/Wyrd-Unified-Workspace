
import {
  Menu,
  ChevronDown,
  ChevronRight,
} from 'lucide-react';

import { useLocation, Link } from 'react-router-dom';

import {
  navigation,
  resourceNavigation,
} from '../data/navigation';

export default function Topbar({
  role,
  onRoleChange,
  onMenuClick,
  mobileOpen,
}) {
  const location = useLocation();

  const currentPage = [
    ...navigation,
    ...resourceNavigation,
  ].find(
    (item) =>
      item.path === location.pathname ||
      (
        item.path !== '/' &&
        location.pathname.startsWith(`${item.path}/`)
      )
  );

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          className="mobile-menu-button"
          aria-label="Open navigation"
          aria-expanded={mobileOpen}
          aria-controls="workspace-sidebar"
          onClick={onMenuClick}
        >
          <Menu size={22} />
        </button>

        <nav
          className="breadcrumbs"
          aria-label="Breadcrumb"
        >
          <Link to="/">Workspace</Link>

          <ChevronRight
            size={14}
            aria-hidden="true"
          />

          <span aria-current="page">
            {currentPage?.label || 'Home'}
          </span>
        </nav>
      </div>

      <div className="topbar-right">
        <div className="role-control">
          <label htmlFor="workspace-role">
            Preview as
          </label>

          <div className="role-select-wrapper">
            <select
              id="workspace-role"
              value={role}
              onChange={(event) =>
                onRoleChange(event.target.value)
              }
            >
              <option value="manager">
                Studio manager
              </option>

              <option value="editor">
                Editor
              </option>
            </select>

            <ChevronDown
              size={15}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
