import { useEffect, useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Stats from './components/Stats.jsx';
import TopWeek from './components/TopWeek.jsx';
import Catalog from './components/Catalog.jsx';
import OnlineWidget from './components/OnlineWidget.jsx';
import BotsPanel from './components/BotsPanel.jsx';
import ResourceModal from './components/ResourceModal.jsx';
import AuthModal from './components/AuthModal.jsx';
import ViewHistory from './components/ViewHistory.jsx';
import { STATS } from './data.js';
import { fetchResources, fetchOnline, fetchBots } from './api.js';

const loadJSON = (key, fallback) => {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
};

export default function App() {
  const [resources, setResources] = useState([]);
  const [online, setOnline] = useState([]);
  const [bots, setBots] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selected, setSelected] = useState(null);
  const [history, setHistory] = useState(() => loadJSON('th_history', []));
  const [user, setUser] = useState(() => loadJSON('th_user', null));
  const [authMode, setAuthMode] = useState(null); // 'login' | 'register' | null

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const [res, onl, bt] = await Promise.all([fetchResources(), fetchOnline(), fetchBots()]);
        if (!alive) return;
        setResources(res);
        setOnline(onl);
        setBots(bt);
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  // Закрытие модалок по Escape
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setSelected(null);
        setAuthMode(null);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  // Блокировка прокрутки фона, пока открыта модалка
  useEffect(() => {
    const open = Boolean(selected) || Boolean(authMode);
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [selected, authMode]);

  const topWeek = useMemo(
    () => [...resources].sort((a, b) => b.weekly - a.weekly).slice(0, 3),
    [resources],
  );

  const historyItems = useMemo(
    () =>
      [...history]
        .reverse()
        .map((id) => resources.find((r) => r.id === id))
        .filter(Boolean)
        .slice(0, 3),
    [history, resources],
  );

  const openResource = (r) => {
    setSelected(r);
    setHistory((prev) => {
      const next = [...prev.filter((id) => id !== r.id), r.id].slice(-8);
      localStorage.setItem('th_history', JSON.stringify(next));
      return next;
    });
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('th_history');
  };

  const handleAuth = (u) => {
    setUser(u);
    localStorage.setItem('th_user', JSON.stringify(u));
    setAuthMode(null);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('th_user');
  };

  return (
    <div className={`app ${historyItems.length ? 'has-history' : ''}`}>
      <Header user={user} onOpenAuth={setAuthMode} onLogout={handleLogout} />

      <main className="main">
        <Hero />
        <Stats stats={STATS} />
        <TopWeek items={topWeek} loading={loading} onOpen={openResource} />

        <div className="content-grid">
          <div className="col-main">
            <Catalog resources={resources} loading={loading} onOpen={openResource} />
          </div>
          <div className="col-side">
            <OnlineWidget users={online} loading={loading} />
            <BotsPanel bots={bots} loading={loading} />
          </div>
        </div>
      </main>

      <footer className="footer">
        <span className="footer-logo">
          TRADARUS <em>HUB</em>
        </span>
        <span className="footer-note">
          Каталог ресурсов для GTA / MTA · {new Date().getFullYear()}
        </span>
      </footer>

      <ViewHistory items={historyItems} onOpen={openResource} onClear={clearHistory} />
      {selected && <ResourceModal r={selected} onClose={() => setSelected(null)} />}
      {authMode && <AuthModal mode={authMode} onClose={() => setAuthMode(null)} onAuth={handleAuth} />}
    </div>
  );
}
