
import {
  useParams,
  useOutletContext,
  Navigate,
  Link,
} from 'react-router-dom';

import {
  ArrowLeft,
  Clock3,
  MessageSquare,
  CalendarDays,
  UserRound,
} from 'lucide-react';

import Card from '../components/Card';

import ResponsibilityPanel from
  '../components/clients/ResponsibilityPanel';

import AccountOverview from
  '../components/clients/AccountOverview';

import {
  getClientWorkspace,
  getAttentionItems,
} from '../data/workspace';

export default function ClientDetail() {
  const { clientId } = useParams();
  const { role } = useOutletContext();

  const workspace = getClientWorkspace(clientId);

  const { client, latestMessage } = workspace;

  if (!client) {
    return <Navigate to="/clients" replace />;
  }

  const attention = getAttentionItems(role, clientId);

  const meeting = [...workspace.meetings].sort(
    (a, b) => a.minutesUntil - b.minutesUntil
  )[0];

  return (
    <div className="workspace-page client-detail-page">
      <Link to="/clients" className="client-back-link">
        <ArrowLeft size={16} />
        All clients
      </Link>

      <header className="client-detail-header">
        <div className="client-detail-identity">
          <div
            className="client-avatar client-avatar--large"
            style={{
              backgroundColor: client.colour,
            }}
          >
            {client.initials}
          </div>

          <div>
            <span className="page-eyebrow">
              CLIENT BRIEFING
            </span>

            <h1>{client.name}</h1>

            <p>
              {client.industry} · {client.contact}
            </p>
          </div>
        </div>

        {meeting && (
          <div className="client-meeting-indicator">
            <Clock3 size={20} />

            <div>
              <strong>
                Call in {meeting.minutesUntil} minutes
              </strong>

              <span>
                {meeting.time} · {meeting.duration} min
              </span>
            </div>
          </div>
        )}
      </header>

      <Card className="latest-message-card">
        <div className="latest-message-heading">
          <MessageSquare size={18} />

          <h2>Latest client message</h2>
        </div>

        {latestMessage ? (
          <>
            <blockquote>
              “{latestMessage.text}”
            </blockquote>

            <div className="latest-message-meta">
              <strong>{latestMessage.sender}</strong>
              <span>·</span>
              <span>{latestMessage.timestamp}</span>
            </div>
          </>
        ) : (
          <p>No client messages yet.</p>
        )}
      </Card>

      <div className="client-context-grid">
        <Card className="client-context-card">
          <div className="client-context-icon">
            <CalendarDays size={20} />
          </div>

          <div>
            <span>Meeting agenda</span>

            <h3>
              {meeting?.title || 'No upcoming meeting'}
            </h3>

            <p>
              {meeting?.agenda ||
                'No meeting is scheduled for today.'}
            </p>
          </div>
        </Card>

        <Card className="client-context-card">
          <div className="client-context-icon">
            <UserRound size={20} />
          </div>

          <div>
            <span>Account contacts</span>

            <h3>{client.contact}</h3>

            <p>
              {client.contactRole} · Account lead:
              {' '}{client.accountLead}
            </p>
          </div>
        </Card>
      </div>

      <section className="client-responsibilities">
        <div className="section-heading">
          <div>
            <h2>Before the call</h2>

            <p className="section-description">
              Outstanding commitments and dependencies.
            </p>
          </div>

          <span className="section-meta">
            {attention.length} open actions
          </span>
        </div>

        <div className="responsibility-grid">
          <ResponsibilityPanel
            items={attention}
            type="waiting-on-us"
          />

          <ResponsibilityPanel
            items={attention}
            type="waiting-on-client"
          />
        </div>
      </section>

      <AccountOverview
        key={`${clientId}-${role}`}
        workspace={workspace}
        role={role}
      />
    </div>
  );
}
