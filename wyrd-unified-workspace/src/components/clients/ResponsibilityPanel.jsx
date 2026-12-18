
import { CircleAlert, Hourglass, CheckCircle2 } from 'lucide-react';

import Card from '../Card';
import ResponsibilityTag from '../ResponsibilityTag';

export default function ResponsibilityPanel({
  items,
  type,
}) {
  const isUs = type === 'waiting-on-us';

  const Icon = isUs ? CircleAlert : Hourglass;

  const title = isUs
    ? 'Waiting on us'
    : 'Waiting on client';

  const actions = items.filter(
    (item) => item.status === type
  );

  return (
    <Card
      className={`responsibility-panel ${
        isUs
          ? 'responsibility-panel--us'
          : 'responsibility-panel--client'
      }`}
    >
      <div className="responsibility-panel-header">
        <Icon size={20} />

        <h2>{title}</h2>

        <strong>{actions.length}</strong>
      </div>

      <p className="responsibility-description">
        {isUs
          ? 'Commitments our team needs to fulfil.'
          : 'Responses, payments and approvals we need.'}
      </p>

      {actions.length === 0 ? (
        <div className="responsibility-clear">
          <CheckCircle2 size={20} />
          <span>Nothing outstanding.</span>
        </div>
      ) : (
        <div className="responsibility-list">
          {actions.map((item) => (
            <div
              className="responsibility-item"
              key={item.id}
            >
              <span className="responsibility-module">
                {item.moduleLabel}
              </span>

              <strong>{item.task}</strong>

              <div className="responsibility-item-meta">
                <span>{item.owner}</span>

                <span
                  className={
                    item.due === 'Yesterday'
                      ? 'attention-due--overdue'
                      : ''
                  }
                >
                  {item.due === 'Yesterday'
                    ? 'Overdue'
                    : item.due}
                </span>
              </div>

              <ResponsibilityTag status={item.status} />
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
