
import {
  House,
  FolderKanban,
  UsersRound,
  Wallet,
  UserRoundPlus,
  ChartNoAxesCombined,
  Palette,
} from 'lucide-react';

export const navigation = [
  {
    id: 'home',
    label: 'Home',
    path: '/',
    icon: House,
    roles: ['manager', 'editor'],
  },
  {
    id: 'projects',
    label: 'Projects',
    path: '/projects',
    icon: FolderKanban,
    roles: ['manager', 'editor'],
  },
  {
    id: 'clients',
    label: 'Clients',
    path: '/clients',
    icon: UsersRound,
    roles: ['manager', 'editor'],
  },
  {
    id: 'finance',
    label: 'Finance',
    path: '/finance',
    icon: Wallet,
    roles: ['manager'],
  },
  {
    id: 'hiring',
    label: 'Hiring',
    path: '/hiring',
    icon: UserRoundPlus,
    roles: ['manager'],
  },
  {
    id: 'sales',
    label: 'Sales',
    path: '/sales',
    icon: ChartNoAxesCombined,
    roles: ['manager'],
  },
];

export const resourceNavigation = [
  {
    id: 'design-system',
    label: 'Design system',
    path: '/design-system',
    icon: Palette,
    roles: ['manager', 'editor'],
  },
];

export const roles = {
  manager: {
    name: 'Alex Morgan',
    initials: 'AM',
    label: 'Studio manager',
    description: 'Access to all five business modules.',
  },
  editor: {
    name: 'Alex Morgan',
    initials: 'AM',
    label: 'Editor',
    description: 'Access to Projects and Clients.',
  },
};

export function getVisibleNavigation(role) {
  return navigation.filter((item) =>
    item.roles.includes(role)
  );
}

export function canAccessModule(role, moduleId) {
  return navigation.some(
    (item) =>
      item.id === moduleId &&
      item.roles.includes(role)
  );
}
