
import Card from '../components/Card';
import EmptyState from '../components/EmptyState';

const descriptions = {
  Projects:
    'Manage deliverables, deadlines and production progress.',
  Clients:
    'Stay connected to client conversations and approvals.',
  Finance:
    'Track invoices, payments and financial commitments.',
  Hiring:
    'Manage candidates, interviews and resource requirements.',
  Sales:
    'Track opportunities, proposals and upcoming deals.',
};

export default function ModulePage({ title, icon }) {
  return (
    <div className="workspace-page">
      <header className="page-header">
        <span className="page-eyebrow">
          WORKSPACE / {title.toUpperCase()}
        </span>

        <h1>{title}</h1>

        <p>{descriptions[title]}</p>
      </header>

      <Card>
        <EmptyState
          icon={icon}
          title={`${title} workspace`}
          description="Module navigation is ready. Connected workspace data will be added in the next development phase."
        />
      </Card>
    </div>
  );
}
