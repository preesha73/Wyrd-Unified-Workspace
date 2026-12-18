
const labels = {
  'waiting-on-us': 'Waiting on us',
  'waiting-on-client': 'Waiting on client',
  'in-progress': 'In progress',
  completed: 'Completed',
  'not-started': 'Not started',
  overdue: 'Overdue',
};

const tones = {
  'waiting-on-us': 'us',
  'waiting-on-client': 'client',
  'in-progress': 'progress',
  completed: 'completed',
  'not-started': 'neutral',
  overdue: 'overdue',
};

export default function StatusTag({ status }) {
  return (
    <span
      className={`responsibility-tag responsibility-tag--${
        tones[status] || 'neutral'
      }`}
    >
      <span
        className="responsibility-dot"
        aria-hidden="true"
      />

      {labels[status] || status}
    </span>
  );
}
