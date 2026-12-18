
import { useState } from 'react';

import {
  FolderKanban,
  MessageSquare,
  Wallet,
  UserRoundPlus,
  ChartNoAxesCombined,
  FolderOpen,
} from 'lucide-react';

import Card from '../Card';
import EmptyState from '../EmptyState';
import ResponsibilityTag from '../ResponsibilityTag';

import { formatCurrency } from '../../data/workspace';

const tabs = [
  {
    id: 'projects',
    label: 'Projects',
    icon: FolderKanban,
  },
  {
    id: 'messages',
    label: 'Clients',
    icon: MessageSquare,
  },
  {
    id: 'invoices',
    label: 'Finance',
    icon: Wallet,
  },
  {
    id: 'hiring',
    label: 'Hiring',
    icon: UserRoundPlus,
  },
  {
    id: 'opportunities',
    label: 'Sales',
    icon: ChartNoAxesCombined,
  },
];

function ProjectRecord({ record }) {
  return (
    <div className="account-record">
      <div className="account-record-heading">
        <div>
          <span className="record-id">{record.id}</span>
          <h3>{record.title}</h3>
        </div>

        <ResponsibilityTag status={record.status} />
      </div>

      <p>{record.task}</p>

      <div className="project-progress-label">
        <span>Project progress</span>
        <strong>{record.progress}%</strong>
      </div>

      <div
        className="project-progress"
        role="progressbar"
        aria-label={`${record.title} progress`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={record.progress}
      >
        <div
          style={{ width: `${record.progress}%` }}
        />
      </div>

      <div className="account-record-meta">
        <span>Owner: {record.owner}</span>
        <span>Due: {record.due}</span>
      </div>
    </div>
  );
}

function MessageRecord({ record }) {
  return (
    <div className="account-record">
      <div className="account-record-heading">
        <div>
          <h3>{record.sender}</h3>
          <span className="record-id">
            {record.timestamp}
          </span>
        </div>

        <ResponsibilityTag status={record.status} />
      </div>

      <blockquote className="conversation-message">
        “{record.text}”
      </blockquote>
    </div>
  );
}

function FinanceRecord({ record }) {
  return (
    <div className="account-record">
      <div className="account-record-heading">
        <div>
          <span className="record-id">{record.id}</span>
          <h3>{record.title}</h3>
        </div>

        <ResponsibilityTag status={record.status} />
      </div>

      <strong className="account-amount">
        {formatCurrency(record.amount)}
      </strong>

      <p>{record.task}</p>

      <div className="account-record-meta">
        <span>Status: {record.paymentStatus}</span>
        <span>Due: {record.due}</span>
        <span>Owner: {record.owner}</span>
      </div>
    </div>
  );
}

function HiringRecord({ record }) {
  return (
    <div className="account-record">
      <div className="account-record-heading">
        <div>
          <span className="record-id">{record.id}</span>
          <h3>{record.title}</h3>
        </div>

        <ResponsibilityTag status={record.status} />
      </div>

      <p>Candidate: {record.candidate}</p>
      <p>{record.task}</p>

      <div className="account-record-meta">
        <span>Owner: {record.owner}</span>
        <span>Due: {record.due}</span>
      </div>
    </div>
  );
}

function SalesRecord({ record }) {
  return (
    <div className="account-record">
      <div className="account-record-heading">
        <div>
          <span className="record-id">{record.id}</span>
          <h3>{record.title}</h3>
        </div>

        <ResponsibilityTag status={record.status} />
      </div>

      <strong className="account-amount">
        {formatCurrency(record.amount)}
      </strong>

      <p>{record.task}</p>

      <div className="account-record-meta">
        <span>Stage: {record.stage}</span>
        <span>Owner: {record.owner}</span>
        <span>Due: {record.due}</span>
      </div>
    </div>
  );
}

const recordComponents = {
  projects: ProjectRecord,
  messages: MessageRecord,
  invoices: FinanceRecord,
  hiring: HiringRecord,
  opportunities: SalesRecord,
};

export default function AccountOverview({
  workspace,
  role,
}) {
  const [activeTab, setActiveTab] = useState('projects');

  const visibleTabs = tabs.filter(
    (tab) =>
      role === 'manager' ||
      ['projects', 'messages'].includes(tab.id)
  );

  const currentTab = visibleTabs.some(
    (tab) => tab.id === activeTab
  )
    ? activeTab
    : 'projects';

  const records = workspace[currentTab] || [];

  const RecordComponent = recordComponents[currentTab];

  return (
    <section className="account-overview">
      <div className="section-heading">
        <div>
          <h2>Account overview</h2>

          <p className="section-description">
            Everything connected to this relationship.
          </p>
        </div>
      </div>

      <Card className="account-overview-card">
        <div
          className="account-tabs"
          aria-label="Filter account information"
        >
          {visibleTabs.map((tab) => {
            const Icon = tab.icon;

            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={currentTab === tab.id}
                className={`account-tab ${
                  currentTab === tab.id
                    ? 'account-tab--active'
                    : ''
                }`}
                onClick={() => setActiveTab(tab.id)}
              >
                <Icon size={16} />

                {tab.label}

                <span>
                  {workspace[tab.id]?.length || 0}
                </span>
              </button>
            );
          })}
        </div>

        {records.length === 0 ? (
          <EmptyState
            icon={FolderOpen}
            title="No records yet"
            description="There are no records for this client in this module."
          />
        ) : (
          <div className="account-records">
            {records.map((record) => (
              <RecordComponent
                key={record.id}
                record={record}
              />
            ))}
          </div>
        )}
      </Card>
    </section>
  );
}
