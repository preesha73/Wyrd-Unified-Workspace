
import { useState } from 'react';
import { ArrowUpRight, ListChecks } from 'lucide-react';
import { Link } from 'react-router-dom';

import Card from '../Card';
import Button from '../Button';
import EmptyState from '../EmptyState';

const filters = [
  { value: 'all', label: 'All actions' },
  { value: 'waiting-on-us', label: 'Waiting on us' },
  {
    value: 'waiting-on-client',
    label: 'Waiting on client',
  },
];

export default function AttentionQueue({
  items,
  filter,
  onFilterChange,
}) {
  const [visibleCount, setVisibleCount] = useState(6);

  const filtered = items.filter(
    (item) => filter === 'all' || item.status === filter
  );

  const visible = filtered.slice(0, visibleCount);

  function changeFilter(value) {
    setVisibleCount(6);
    onFilterChange(value);
  }

  return (
    <section
      className="attention-section"
      id="attention-queue"
    >
      <div className="section-heading">
        <div>
          <h2>Attention queue</h2>

          <p className="section-description">
            Actions due today and overdue.
          </p>
        </div>

        <span className="section-meta">
          {filtered.length} actions
        </span>
      </div>

      <Card className="attention-card">
        <div
          className="attention-filters"
          aria-label="Filter attention items"
        >
          {filters.map((item) => {
            const count = items.filter(
              (action) =>
                item.value === 'all' ||
                action.status === item.value
            ).length;

            return (
              <button
                key={item.value}
                type="button"
                aria-pressed={filter === item.value}
                className={`attention-filter ${
                  filter === item.value
                    ? 'attention-filter--active'
                    : ''
                }`}
                onClick={() => changeFilter(item.value)}
              >
                {item.label}
                <span>{count}</span>
              </button>
            );
          })}
        </div>

        {visible.length === 0 ? (
          <EmptyState
            icon={ListChecks}
            title="You're all caught up"
            description="No actions match this filter."
          />
        ) : (
          <div className="attention-list">
            {visible.map((item) => (
              <div className="attention-row" key={item.id}>
                <div className="attention-row-main">
                  <div className="attention-context">
                    <span>{item.moduleLabel}</span>
                    <span>·</span>
                    <span>{item.clientName}</span>
                  </div>

                  <Link
                    to={`/clients/${item.clientId}`}
                    className="attention-task"
                  >
                    {item.task}
                  </Link>

                  <span className="attention-owner">
                    {item.owner}
                  </span>
                </div>

                <div className="attention-row-status">
                  <span
                    className={`responsibility-tag ${
                      item.status === 'waiting-on-us'
                        ? 'responsibility-tag--us'
                        : 'responsibility-tag--client'
                    }`}
                  >
                    <span className="responsibility-dot" />

                    {item.status === 'waiting-on-us'
                      ? 'Waiting on us'
                      : 'Waiting on client'}
                  </span>

                  <span
                    className={`attention-due ${
                      item.due === 'Yesterday'
                        ? 'attention-due--overdue'
                        : ''
                    }`}
                  >
                    {item.due === 'Yesterday'
                      ? 'Overdue'
                      : item.due}
                  </span>
                </div>

                <Link
                  to={`/clients/${item.clientId}`}
                  className="attention-link"
                  aria-label={`Open ${item.clientName} account`}
                >
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            ))}
          </div>
        )}

        {filtered.length > visibleCount && (
          <div className="attention-footer">
            <Button
              variant="ghost"
              size="sm"
              onClick={() =>
                setVisibleCount((count) => count + 6)
              }
            >
              Show more actions
              ({filtered.length - visibleCount} remaining)
            </Button>
          </div>
        )}

        {visibleCount > 6 && (
          <div className="attention-footer">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setVisibleCount(6)}
            >
              Show fewer actions
            </Button>
          </div>
        )}
      </Card>
    </section>
  );
}
