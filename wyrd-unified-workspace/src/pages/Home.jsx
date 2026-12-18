
import { useState } from 'react';

import {
  useOutletContext,
  useNavigate,
  Link,
} from 'react-router-dom';

import {
  CircleAlert,
  Hourglass,
  FolderKanban,
  CalendarDays,
  ArrowUpRight,
} from 'lucide-react';

import Card from '../components/Card';

import SummaryCard from '../components/dashboard/SummaryCard';
import NextCall from '../components/dashboard/NextCall';
import AttentionQueue from '../components/dashboard/AttentionQueue';

import {
  getVisibleNavigation,
  roles,
} from '../data/navigation';

import {
  getDashboardSummary,
  getAttentionItems,
  getClient,
  meetings,
} from '../data/workspace';

export default function Home() {
  const { role } = useOutletContext();
  const navigate = useNavigate();

  const [filter, setFilter] = useState('all');

  const summary = getDashboardSummary(role);

  const attention = getAttentionItems(role).filter(
    (item) =>
      item.due === 'Today' ||
      item.due === 'Yesterday'
  );

  const sortedMeetings = [...meetings].sort(
    (a, b) => a.minutesUntil - b.minutesUntil
  );

  const nextMeeting = sortedMeetings[0];

  const modules = getVisibleNavigation(role).filter(
    (item) => item.id !== 'home'
  );

  function scrollToSection(id) {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }

  function selectAttention(value) {
    setFilter(value);
    scrollToSection('attention-queue');
  }

  return (
    <div className="workspace-page dashboard-page">
      <header className="dashboard-header">
        <div>
          <span className="page-eyebrow">
            DAILY BRIEFING
          </span>

          <h1>
            Good morning, {roles[role].name.split(' ')[0]}.
          </h1>

          <p>
            Here's what needs your attention today.
          </p>
        </div>

        <div className="dashboard-date">
          <CalendarDays size={17} />

          <div>
            <strong>Today's overview</strong>
            <span>10:00 AM · Demo workspace</span>
          </div>
        </div>
      </header>

      <section
        className="summary-grid"
        aria-label="Today's summary"
      >
        <SummaryCard
          label="Waiting on us"
          value={summary.waitingOnUs}
          description="Actions our team owes"
          icon={CircleAlert}
          tone="us"
          active={filter === 'waiting-on-us'}
          onClick={() =>
            selectAttention('waiting-on-us')
          }
        />

        <SummaryCard
          label="Waiting on client"
          value={summary.waitingOnClient}
          description="Responses and approvals"
          icon={Hourglass}
          tone="client"
          active={filter === 'waiting-on-client'}
          onClick={() =>
            selectAttention('waiting-on-client')
          }
        />

        <SummaryCard
          label="Active projects"
          value={summary.activeProjects}
          description="Across client accounts"
          icon={FolderKanban}
          tone="forest"
          onClick={() => navigate('/projects')}
        />

        <SummaryCard
          label="Today's calls"
          value={summary.todaysCalls}
          description="Scheduled meetings"
          icon={CalendarDays}
          onClick={() => scrollToSection('today-calls')}
        />
      </section>

      <div className="dashboard-main-grid">
        <AttentionQueue
          key={role}
          items={attention}
          filter={filter}
          onFilterChange={setFilter}
        />

        <aside className="dashboard-right">
          <section id="today-calls">
            <div className="section-heading">
              <h2>Coming up next</h2>
            </div>

            <NextCall meeting={nextMeeting} />
          </section>

          <section className="schedule-section">
            <div className="section-heading">
              <h2>Later today</h2>
            </div>

            <Card className="schedule-card">
              {sortedMeetings.slice(1).map((meeting) => (
                <Link
                  key={meeting.id}
                  to={`/clients/${meeting.clientId}`}
                  className="schedule-row"
                >
                  <div className="schedule-time">
                    {meeting.time}
                  </div>

                  <div className="schedule-details">
                    <strong>
                      {getClient(meeting.clientId)?.name}
                    </strong>

                    <span>{meeting.title}</span>
                  </div>

                  <ArrowUpRight size={15} />
                </Link>
              ))}
            </Card>
          </section>
        </aside>
      </div>

      <section className="quick-access-section">
        <div className="section-heading">
          <h2>Your workspace</h2>

          <span className="section-meta">
            {modules.length} modules
          </span>
        </div>

        <div className="quick-access-grid">
          {modules.map((module) => {
            const Icon = module.icon;

            return (
              <Link
                key={module.id}
                to={module.path}
                className="quick-access-item"
              >
                <Icon size={19} />
                <span>{module.label}</span>
                <ArrowUpRight size={15} />
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
