import { 
  BrowserRouter as Router,
  Routes,
  Route
} from 'react-router-dom';

import MainLayout from "./layout/MainLayout";
import Dashboard from './pages/Dashboard/Dashboard';
import DevicesPage from './pages/Devices/DevicesPage';
import SettingsPage from './pages/Settings/SettingsPage';
import WelcomePage from './pages/Welcome/WelcomePage';

function App() {
 
  return (
    <Router>
      <Routes>

        {/* Página de bienvenida */}
        <Route path="/" element={<WelcomePage />} />

        {/* Panel principal */}
        <Route
          path="/dashboard"
          element={
            <MainLayout>
              <Dashboard />
            </MainLayout>
          }
        />

        <Route
          path="/devices"
          element={
            <MainLayout>
              <DevicesPage />
            </MainLayout>
          }
        />

        <Route
          path="/settings"
          element={
            <MainLayout>
              <SettingsPage />
            </MainLayout>
          }
        />

      </Routes>
    </Router>
  );
}

export default App;