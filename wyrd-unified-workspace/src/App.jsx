
import { useEffect, useState } from 'react';
import ClientDetail from './pages/ClientDetail';
import Clients from './pages/Clients';
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';

import AppLayout from './layouts/AppLayout';
import Home from './pages/Home';
import ModulePage from './pages/ModulePage';
import DesignSystem from './pages/DesignSystem';

import {
  navigation,
  canAccessModule,
} from './data/navigation';

function getSavedRole() {
  try {
    const saved = localStorage.getItem('nexus-role');

    return saved === 'editor' ? 'editor' : 'manager';
  } catch {
    return 'manager';
  }
}

export default function App() {
  const [role, setRole] = useState(getSavedRole);

  useEffect(() => {
    try {
      localStorage.setItem('nexus-role', role);
    } catch {
      // Continue if browser storage is unavailable.
    }
  }, [role]);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          element={
            <AppLayout
              role={role}
              onRoleChange={setRole}
            />
          }
        >
          <Route index element={<Home />} />

          {navigation
            .filter(
              (item) => !['home', 'clients'].includes(item.id)
            )
            .map((item) => (
              <Route
                key={item.id}
                path={item.path}
                element={
                  canAccessModule(role, item.id) ? (
                    <ModulePage
                      title={item.label}
                      icon={item.icon}
                    />
                  ) : (
                    <Navigate to="/" replace />
                  )
                }
              />
            ))}

          <Route path="/clients" element={<Clients />} />

          <Route
            path="/clients/:clientId"
            element={<ClientDetail />}
          />

          <Route
            path="/clients/:clientId"
            element={<ClientDetail />}
          />
          <Route
            path="/design-system"
            element={<DesignSystem />}
          />

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
