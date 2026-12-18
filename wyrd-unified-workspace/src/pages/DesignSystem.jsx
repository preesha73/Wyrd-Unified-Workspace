
import { useState } from 'react';
import { Plus, Search, FolderKanban } from 'lucide-react';

import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';
import StatusTag from '../components/StatusTag';
import Table from '../components/Table';
import Tabs from '../components/Tabs';
import EmptyState from '../components/EmptyState';
import Alert from '../components/Alert';

const colours = [
  { name: 'Graphite', hex: '#202825', token: '--color-graphite' },
  { name: 'Forest', hex: '#315C48', token: '--color-forest' },
  { name: 'Sage', hex: '#E3EBE5', token: '--color-sage' },
  { name: 'Canvas', hex: '#F5F6F4', token: '--color-bg' },
  { name: 'Surface', hex: '#FFFFFF', token: '--color-surface' },
  { name: 'Danger', hex: '#A63D40', token: '--color-danger' },
  { name: 'Warning', hex: '#8A5A12', token: '--color-warning' },
  { name: 'Success', hex: '#315C48', token: '--color-success' },
  { name: 'Info', hex: '#3B6175', token: '--color-info' },
];

const typography = [
  { name: 'Display', size: 40, weight: 800 },
  { name: 'Page heading', size: 32, weight: 800 },
  { name: 'Section heading', size: 24, weight: 700 },
  { name: 'Subheading', size: 20, weight: 700 },
  { name: 'Card heading', size: 16, weight: 700 },
  { name: 'Body', size: 14, weight: 400 },
  { name: 'Label', size: 13, weight: 600 },
  { name: 'Caption', size: 12, weight: 500 },
];

const rows = [
  {
    id: 1,
    project: 'Campaign film',
    client: 'Sunrise Foods',
    status: 'waiting-on-us',
  },
  {
    id: 2,
    project: 'Brand launch',
    client: 'Forma Studio',
    status: 'waiting-on-client',
  },
  {
    id: 3,
    project: 'Social campaign',
    client: 'Northline',
    status: 'completed',
  },
];

const columns = [
  { key: 'project', label: 'Project' },
  { key: 'client', label: 'Client' },
  {
    key: 'status',
    label: 'Status',
    render: (row) => <StatusTag status={row.status} />,
  },
];

export default function DesignSystem() {
  const [activeTab, setActiveTab] = useState('all');
  const [search, setSearch] = useState('');
  const [feedback, setFeedback] = useState('');

  const visibleRows = rows.filter((row) => {
    const matchesTab =
      activeTab === 'all' || row.status === activeTab;

    const matchesSearch =
      `${row.project} ${row.client}`
        .toLowerCase()
        .includes(search.toLowerCase());

    return matchesTab && matchesSearch;
  });

  return (
    <main className="design-system">
      <header className="ds-header">
        <span className="ds-eyebrow">
          NEXUS / FOUNDATIONS
        </span>
        <h1>Design system</h1>
        <p>
          A shared visual language for five teams,
          built around clarity, consistency and purpose.
        </p>
      </header>

      <section className="ds-section">
        <h2>01. Colour</h2>
        <p>Restrained brand colours with purposeful semantic states.</p>

        <div className="ds-colour-grid">
          {colours.map((colour) => (
            <div className="ds-colour" key={colour.name}>
              <div
                className="ds-swatch"
                style={{ background: `var(${colour.token})` }}
              />
              <strong>{colour.name}</strong>
              <span>{colour.hex}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="ds-section">
        <h2>02. Typography</h2>
        <p>Manrope — a clear, contemporary sans-serif.</p>

        <Card>
          {typography.map((type) => (
            <div className="ds-type-row" key={type.name}>
              <span className="ds-type-label">
                {type.name} / {type.size}px
              </span>
              <span
                style={{
                  fontSize: type.size,
                  fontWeight: type.weight,
                  lineHeight: 1.3,
                }}
              >
                Clarity in every detail.
              </span>
            </div>
          ))}
        </Card>
      </section>

      <section className="ds-section">
        <h2>03. Spacing</h2>
        <p>A consistent four-pixel spacing foundation.</p>

        <Card>
          <div className="ds-spacing">
            {[4, 8, 12, 16, 20, 24, 32, 40, 48, 64].map(
              (size) => (
                <div className="ds-space-item" key={size}>
                  <div
                    style={{
                      width: size,
                      height: size,
                    }}
                  />
                  <span>{size}px</span>
                </div>
              )
            )}
          </div>
        </Card>
      </section>

      <section className="ds-section">
        <h2>04. Components</h2>
        <p>Eight reusable building blocks across the workspace.</p>

        <Card title="Button" subtitle="Actions and interaction hierarchy">
          <div className="ds-component-row">
            <Button
              icon={Plus}
              onClick={() => setFeedback('Primary action selected.')}
            >
              New project
            </Button>

            <Button
              variant="secondary"
              onClick={() => setFeedback('Secondary action selected.')}
            >
              View details
            </Button>

            <Button
              variant="ghost"
              onClick={() => setFeedback('')}
            >
              Cancel
            </Button>

            <Button
              variant="danger"
              onClick={() => setFeedback('Destructive action preview.')}
            >
              Delete
            </Button>

            <Button disabled>Disabled</Button>
          </div>

          {feedback && (
            <p className="ds-feedback" role="status">
              {feedback}
            </p>
          )}
        </Card>

        <Card title="Input" subtitle="Labels, search and validation">
          <div className="ds-input-grid">
            <Input
              label="Search projects"
              icon={Search}
              placeholder="Try Sunrise..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <Input
              label="Email address"
              defaultValue="invalid-email"
              error="Enter a valid email address."
            />
          </div>
        </Card>

        <Card title="Status tag" subtitle="Consistent responsibility and progress">
          <div className="ds-component-row">
            {[
              'waiting-on-us',
              'waiting-on-client',
              'in-progress',
              'completed',
              'not-started',
              'overdue',
            ].map((status) => (
              <StatusTag key={status} status={status} />
            ))}
          </div>
        </Card>

        <Card title="Card" subtitle="Reusable information container">
          <div className="ds-card-preview">
            <Card title="Active projects" icon={FolderKanban}>
              <div className="ds-stat">12</div>
              <p>Across five client accounts</p>
            </Card>
          </div>
        </Card>

        <Card
          title="Tabs and table"
          subtitle="Try switching tabs or using the search input above."
        >
          <Tabs
            active={activeTab}
            onChange={setActiveTab}
            items={[
              { label: 'All', value: 'all', count: 3 },
              { label: 'Waiting on us', value: 'waiting-on-us' },
              { label: 'Waiting on client', value: 'waiting-on-client' },
              { label: 'Completed', value: 'completed' },
            ]}
          />

          <Table
            columns={columns}
            rows={visibleRows}
            caption="Sample projects"
            emptyMessage="No projects match the current filters."
          />
        </Card>

        <Card title="Empty state">
          <EmptyState
            action={
              <Button
                variant="secondary"
                onClick={() => {
                  setSearch('');
                  setActiveTab('all');
                  setFeedback('Sample filters reset.');
                }}
              >
                Reset filters
              </Button>
            }
          />
        </Card>

        <Card title="Alert" subtitle="Contextual information and feedback">
          <div className="ds-alert-stack">
            <Alert variant="info" title="Upcoming client call">
              Sunrise Foods — campaign review in 10 minutes.
            </Alert>

            <Alert variant="warning" title="Awaiting approval">
              The client has not approved the latest storyboard.
            </Alert>

            <Alert variant="danger" title="Action required">
              The revised delivery schedule is overdue.
            </Alert>

            <Alert variant="success" title="Payment received">
              Invoice NX-1042 has been settled.
            </Alert>
          </div>
        </Card>
      </section>

      <footer className="ds-footer">
        Nexus Design System · Version 1.0
      </footer>
    </main>
  );
}
