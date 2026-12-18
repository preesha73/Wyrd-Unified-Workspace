
import { Inbox } from 'lucide-react';

export default function EmptyState({
  title = "You're all caught up",
  description = 'There is nothing that needs your attention.',
  icon: Icon = Inbox,
  action,
}) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">
        <Icon size={26} aria-hidden="true" />
      </div>

      <h3>{title}</h3>
      <p>{description}</p>

      {action}
    </div>
  );
}
