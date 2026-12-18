
import {
  ArrowUpRight,
  Clock3,
  CalendarDays,
  MessageSquare,
} from 'lucide-react';

import { useNavigate } from 'react-router-dom';

import Card from '../Card';
import Button from '../Button';
import EmptyState from '../EmptyState';

import {
  getClient,
  getLatestMessage,
} from '../../data/workspace';

export default function NextCall({ meeting }) {
  const navigate = useNavigate();

  if (!meeting) {
    return (
      <Card>
        <EmptyState
          icon={CalendarDays}
          title="No upcoming calls"
          description="Your calendar is clear."
        />
      </Card>
    );
  }

  const client = getClient(meeting.clientId);
  const message = getLatestMessage(meeting.clientId);

  return (
    <Card className="next-call-card">
      <div className="next-call-heading">
        <div className="call-countdown">
          <Clock3 size={15} />

          <span>
            NEXT CALL · IN {meeting.minutesUntil} MINUTES
          </span>
        </div>

        <CalendarDays size={20} />
      </div>

      <div className="call-client">
        <div
          className="client-avatar"
          style={{ backgroundColor: client.colour }}
        >
          {client.initials}
        </div>

        <div>
          <h2>{client.name}</h2>
          <p>{client.industry}</p>
        </div>
      </div>

      <div className="call-details">
        <strong>{meeting.title}</strong>

        <span>
          {meeting.time} · {meeting.duration} min
        </span>

        <p>{meeting.agenda}</p>
      </div>

      {message && (
        <div className="call-message">
          <div className="call-message-label">
            <MessageSquare size={15} />
            <span>Latest client message</span>
          </div>

          <p>“{message.text}”</p>

          <small>
            {message.sender} · {message.timestamp}
          </small>
        </div>
      )}

      <Button
        variant="primary"
        icon={ArrowUpRight}
        onClick={() =>
          navigate(`/clients/${meeting.clientId}`)
        }
      >
        Prepare for call
      </Button>
    </Card>
  );
}
