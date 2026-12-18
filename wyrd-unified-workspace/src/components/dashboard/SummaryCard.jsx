
import { ArrowUpRight } from 'lucide-react';
import Card from '../Card';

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
    <Card
      className={`summary-card summary-card--${tone} ${
        active ? 'summary-card--active' : ''
      }`}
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

        {onClick && (
          <button
            type="button"
            className="summary-action"
            aria-label={`View ${label.toLowerCase()}`}
            aria-pressed={active}
            onClick={onClick}
          >
            <ArrowUpRight size={17} />
          </button>
        )}
      </div>
    </Card>
  );
}
