
const statuses = {
  'waiting-on-us': {
    label: 'Waiting on us',
    tone: 'danger',
  },
  'waiting-on-client': {
    label: 'Waiting on client',
    tone: 'warning',
  },
  'in-progress': {
    label: 'In progress',
    tone: 'info',
  },
  completed: {
    label: 'Completed',
    tone: 'success',
  },
  'not-started': {
    label: 'Not started',
    tone: 'neutral',
  },
  overdue: {
    label: 'Overdue',
    tone: 'danger',
  },
  approved: {
    label: 'Approved',
    tone: 'success',
  },
  scheduled: {
    label: 'Scheduled',
    tone: 'info',
  },
};

export default function StatusTag({ status, label }) {
  const config = statuses[status] || {
    label: status || 'Unknown',
    tone: 'neutral',
  };

  return (
    <span className={`status-tag status-tag--${config.tone}`}>
      <span className="status-dot" aria-hidden="true" />
      {label || config.label}
    </span>
  );
}
