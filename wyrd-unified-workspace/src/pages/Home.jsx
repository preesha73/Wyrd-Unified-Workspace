
import { useOutletContext, useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

import Card from '../components/Card';
import Button from '../components/Button';

import {
  getVisibleNavigation,
  roles,
} from '../data/navigation';

export default function Home() {
  const { role } = useOutletContext();
  const navigate = useNavigate();

  const modules = getVisibleNavigation(role).filter(
    (item) => item.id !== 'home'
  );

  return (
    <div className="workspace-page">
      <header className="page-header">
        <span className="page-eyebrow">
          YOUR WORKSPACE
        </span>

        <h1>Your day at a glance.</h1>

        <p>
          Welcome, {roles[role].name.split(' ')[0]}.
          {' '}{roles[role].description}
        </p>
      </header>

      <section className="workspace-section">
        <div className="section-heading">
          <h2>Your modules</h2>

          <span className="section-meta">
            {modules.length} available
          </span>
        </div>

        <div className="module-grid">
          {modules.map((module) => (
            <Card
              key={module.id}
              className="module-card"
              title={module.label}
              icon={module.icon}
            >
              <p>
                Open your {module.label.toLowerCase()}
                {' '}workspace.
              </p>

              <Button
                variant="ghost"
                size="sm"
                icon={ArrowUpRight}
                onClick={() => navigate(module.path)}
              >
                Open module
              </Button>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
