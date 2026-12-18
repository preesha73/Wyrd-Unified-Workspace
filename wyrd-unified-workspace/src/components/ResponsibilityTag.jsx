
const labels = {
  'waiting-on-us': 'Waiting on us',
  'waiting-on-client': 'Waiting on client',
  'in-progress': 'In progress',
  completed: 'Completed',
};

const tones = {
  'waiting-on-us': 'us',
  'waiting-on-client': 'client',
  'in-progress': 'progress',
  completed: 'completed',
};

export default function ResponsibilityTag({ status }) {
  return (
    <span
      className={`responsibility-tag responsibility-tag--${
        tones[status] || 'progress'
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
