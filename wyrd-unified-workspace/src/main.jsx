
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import './styles/tokens.css';
import './styles/global.css';
import './styles/components.css';
import './styles/design-system.css';
import './styles/layout.css';
import './styles/dashboard.css';
import './styles/clients.css';
import './styles/modules.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
