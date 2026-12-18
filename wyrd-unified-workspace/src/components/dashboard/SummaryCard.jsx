
import { ArrowUpRight } from 'lucide-react';

export default function SummaryCard({
  label,
  value,
  description,
  icon: Icon,
  tone = 'neutral',
  onClick,
  active = false,
}) {
  return (
    <button
      type="button"
      className={`card summary-card summary-card--clickable summary-card--${tone} ${
        active ? 'summary-card--active' : ''
      }`}
      onClick={onClick}
      aria-label={`View ${label.toLowerCase()}`}
      aria-pressed={
        tone === 'us' || tone === 'client'
          ? active
          : undefined
      }
    >
      <div className="summary-card-top">
        <span>{label}</span>

        <div className="summary-icon">
          <Icon size={19} aria-hidden="true" />
        </div>
      </div>

      <div className="summary-value">
        {value}
      </div>

      <div className="summary-card-bottom">
        <p>{description}</p>

        <span className="summary-action">
          <ArrowUpRight size={17} aria-hidden="true" />
        </span>
      </div>
    </button>
  );
}
