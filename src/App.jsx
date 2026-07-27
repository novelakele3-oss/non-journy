import { useState, useEffect } from 'react';
import AuthPage from './pages/AuthPage';
import SetupPage from './pages/SetupPage';
import DashboardPage from './pages/DashboardPage';
import ThemeToggle from './components/ThemeToggle';

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('nofx_theme') || 'dark');
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('nofx_user')); } catch { return null; }
  });
  const [setup, setSetup] = useState(() => {
    try { return JSON.parse(localStorage.getItem('nofx_setup')); } catch { return null; }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('nofx_theme', theme);
  }, [theme]);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('nofx_user', JSON.stringify(userData));
  };

  const handleSetup = (setupData) => {
    setSetup(setupData);
    localStorage.setItem('nofx_setup', JSON.stringify(setupData));
  };

  const handleLogout = () => {
    setUser(null);
    setSetup(null);
    localStorage.removeItem('nofx_user');
    localStorage.removeItem('nofx_setup');
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <ThemeToggle theme={theme} setTheme={setTheme} />
      {!user && <AuthPage onLogin={handleLogin} />}
      {user && !setup && <SetupPage onSetup={handleSetup} user={user} />}
      {user && setup && (
        <DashboardPage user={user} setup={setup} onLogout={handleLogout} onSetup={handleSetup} />
      )}
    </div>
  );
}

export default App;
