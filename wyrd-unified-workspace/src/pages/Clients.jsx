
import { useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';

import {
  Search,
  ArrowUpRight,
  UsersRound,
  CalendarDays,
} from 'lucide-react';

import Card from '../components/Card';
import EmptyState from '../components/EmptyState';

import {
  clients,
  getClientWorkspace,
  getAttentionItems,
} from '../data/workspace';

export default function Clients() {
  const { role } = useOutletContext();
  const [search, setSearch] = useState('');

  const filteredClients = clients.filter((client) =>
    [
      client.name,
      client.industry,
      client.contact,
      client.accountLead,
    ]
      .join(' ')
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  );

  return (
    <div className="workspace-page clients-page">
      <header className="page-header">
        <span className="page-eyebrow">
          CLIENT RELATIONSHIPS
        </span>

        <h1>Clients</h1>

        <p>
          Every relationship, conversation and commitment
          in one place.
        </p>
      </header>

      <div className="clients-toolbar">
        <div className="client-search">
          <Search size={18} aria-hidden="true" />

          <input
            type="search"
            placeholder="Search clients..."
            aria-label="Search clients"
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
          />
        </div>

        <span className="section-meta">
          {filteredClients.length} of {clients.length} clients
        </span>
      </div>

      {filteredClients.length === 0 ? (
        <Card>
          <EmptyState
            icon={UsersRound}
            title="No matching clients"
            description="Try searching for another name or industry."
          />
        </Card>
      ) : (
        <div className="client-directory">
          {filteredClients.map((client) => {
            const workspace = getClientWorkspace(client.id);

            const attention = getAttentionItems(
              role,
              client.id
            );

            const activeProjects = workspace.projects.filter(
              (project) => project.status !== 'completed'
            ).length;

            const waitingOnUs = attention.filter(
              (item) => item.status === 'waiting-on-us'
            ).length;

            const waitingOnClient = attention.filter(
              (item) => item.status === 'waiting-on-client'
            ).length;

            const nextMeeting = [...workspace.meetings].sort(
              (a, b) => a.minutesUntil - b.minutesUntil
            )[0];

            return (
              <Link
                key={client.id}
                to={`/clients/${client.id}`}
                className="card directory-card directory-card--clickable"
                aria-label={`Open ${client.name} workspace`}
                >
                <div className="directory-card-header">
                  <div
                    className="client-avatar"
                    style={{
                      backgroundColor: client.colour,
                    }}
                  >
                    {client.initials}
                  </div>

                  <div>
                    <h2>{client.name}</h2>
                    <p>{client.industry}</p>
                  </div>
                </div>

                <div className="directory-contact">
                  <strong>{client.contact}</strong>
                  <span>{client.contactRole}</span>
                </div>

                <div className="directory-stats">
                  <div>
                    <strong>{activeProjects}</strong>
                    <span>Active projects</span>
                  </div>

                  <div className="directory-us">
                    <strong>{waitingOnUs}</strong>
                    <span>On us</span>
                  </div>

                  <div className="directory-client">
                    <strong>{waitingOnClient}</strong>
                    <span>On client</span>
                  </div>
                </div>

                <div className="directory-message">
                  <span>Latest message</span>

                  <p>
                    {workspace.latestMessage?.text ||
                      'No messages yet.'}
                  </p>
                </div>

                <div className="directory-meeting">
                  <CalendarDays size={15} />

                  <span>
                    {nextMeeting
                      ? `Today, ${nextMeeting.time}`
                      : 'No call scheduled'}
                  </span>
                </div>

                <div className="directory-link">
                    Open client workspace
                    <ArrowUpRight size={16} />
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
