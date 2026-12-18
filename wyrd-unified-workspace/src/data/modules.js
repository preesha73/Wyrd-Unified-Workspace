
import {
  FolderKanban,
  Wallet,
  UserRoundPlus,
  ChartNoAxesCombined,
} from 'lucide-react';

import {
  projects,
  invoices,
  hiring,
  opportunities,
  formatCurrency,
} from './workspace';

export const moduleConfig = {
  projects: {
    title: 'Projects',
    eyebrow: 'PRODUCTION & DELIVERY',
    description: 'Track project progress, deadlines and delivery commitments.',
    icon: FolderKanban,
    records: projects,
    columns: [
      {
        label: 'Progress',
        key: 'progress',
        format: (value) => `${value}%`,
      },
      { label: 'Owner', key: 'owner' },
      { label: 'Due', key: 'due' },
    ],
  },

  finance: {
    title: 'Finance',
    eyebrow: 'FINANCIAL OPERATIONS',
    description: 'Keep track of invoices, payments and outstanding balances.',
    icon: Wallet,
    records: invoices,
    columns: [
      {
        label: 'Amount',
        key: 'amount',
        format: formatCurrency,
      },
      { label: 'Payment', key: 'paymentStatus' },
      { label: 'Due', key: 'due' },
    ],
  },

  hiring: {
    title: 'Hiring',
    eyebrow: 'PEOPLE & TALENT',
    description: 'Manage staffing requirements and candidate progress.',
    icon: UserRoundPlus,
    records: hiring,
    columns: [
      { label: 'Candidate', key: 'candidate' },
      { label: 'Owner', key: 'owner' },
      { label: 'Due', key: 'due' },
    ],
  },

  sales: {
    title: 'Sales',
    eyebrow: 'BUSINESS DEVELOPMENT',
    description: 'Manage opportunities, proposals and client growth.',
    icon: ChartNoAxesCombined,
    records: opportunities,
    columns: [
      {
        label: 'Value',
        key: 'amount',
        format: formatCurrency,
      },
      { label: 'Stage', key: 'stage' },
      { label: 'Owner', key: 'owner' },
    ],
  },
};
