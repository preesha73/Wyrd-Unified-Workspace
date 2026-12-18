
import {
  Menu,
  ChevronRight,
  ShieldCheck,
  PenTool,
} from 'lucide-react';

import { useLocation, Link } from 'react-router-dom';

import Dropdown from '../components/Dropdown';

import {
  navigation,
  resourceNavigation,
} from '../data/navigation';

const roleOptions = [
  {
    value: 'manager',
    label: 'Studio manager',
    description: 'All five modules',
    icon: ShieldCheck,
  },
  {
    value: 'editor',
    label: 'Editor',
    description: 'Projects and Clients',
    icon: PenTool,
  },
];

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
          <span className="role-label">
            Preview as
          </span>

          <Dropdown
            label="Preview as"
            menuLabel="Switch workspace role"
            options={roleOptions}
            value={role}
            onChange={onRoleChange}
          />
        </div>
      </div>
    </header>
  );
}
