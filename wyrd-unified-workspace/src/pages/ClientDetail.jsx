
import {
  useParams,
  Navigate,
  Link,
} from 'react-router-dom';

import { ArrowLeft } from 'lucide-react';
import Card from '../components/Card';

import {
  getClient,
  getLatestMessage,
} from '../data/workspace';

export default function ClientDetail() {
  const { clientId } = useParams();

  const client = getClient(clientId);
  const message = getLatestMessage(clientId);

  if (!client) {
    return <Navigate to="/clients" replace />;
  }

  return (
    <div className="workspace-page">
      <Link to="/clients" className="attention-task">
        <ArrowLeft size={15} />
        {' '}Back to clients
      </Link>

      <header
        className="page-header"
        style={{ marginTop: '24px' }}
      >
        <span className="page-eyebrow">
          CLIENT WORKSPACE
        </span>

        <h1>{client.name}</h1>

        <p>
          {client.industry} · {client.contact}
        </p>
      </header>

      <Card title="Latest client message">
        <p>{message?.text || 'No messages yet.'}</p>

        {message && (
          <small>
            {message.sender} · {message.timestamp}
          </small>
        )}
      </Card>
    </div>
  );
}
