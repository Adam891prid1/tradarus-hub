import { useEffect, useRef, useState } from 'react';
import Icon from './Icons.jsx';
import Avatar from './Avatar.jsx';
import { formatDate } from '../data.js';

const NAV = [
  { id: 'catalog', label: 'Каталог' },
  { id: 'online', label: 'Онлайн' },
  { id: 'top', label: 'Топ' },
];

export default function Header({ user, onOpenAuth, onLogout }) {
  const [profileOpen, setProfileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');
  const wrapRef = useRef(null);

  // Закрытие поповера профиля по клику вне
  useEffect(() => {
    if (!profileOpen) return;
    const onDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setProfileOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [profileOpen]);

  // Подсветка активного пункта меню при прокрутке (scroll-spy)
  useEffect(() => {
    const ids = NAV.map((n) => n.id);
    const onScroll = () => {
      const marker = 150;
      let best = null;
      let bestDist = Infinity;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        const dist = Math.abs(top - marker);
        if (dist < bestDist) {
          bestDist = dist;
          best = id;
        }
      }
      const topEl = document.getElementById('top');
      if (topEl && topEl.getBoundingClientRect().top > marker + 260) best = null;
      setActive(best);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="header">
      <div className="header-inner">
        <a href="#top" className="logo" onClick={() => setMenuOpen(false)}>
          <span className="logo-mark">
            <Icon name="layout" size={15} />
          </span>
          <span className="logo-text">
            TRADARUS <em>HUB</em>
          </span>
        </a>

        <nav className="nav">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={`nav-link ${active === n.id ? 'active' : ''}`}
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="header-actions" ref={wrapRef}>
          {user ? (
            <>
              <button className="user-chip" onClick={() => setProfileOpen((v) => !v)}>
                <Avatar name={user.nick} tone={user.tone} size={30} />
                <span className="user-chip-name">{user.nick}</span>
                <Icon name="chevronDown" size={15} />
              </button>

              {profileOpen && (
                <div className="profile-menu">
                  <div className="pm-head">
                    <Avatar name={user.nick} tone={user.tone} size={46} />
                    <div>
                      <div className="pm-nick">{user.nick}</div>
                      <div className="pm-email">{user.email || '—'}</div>
                    </div>
                  </div>
                  <div className="pm-stats">
                    <div className="pm-stat">
                      <div className="pm-stat-value">{formatDate(user.joined)}</div>
                      <div className="pm-stat-label">Дата регистрации</div>
                    </div>
                    <div className="pm-stat">
                      <div className="pm-stat-value">{user.mods ?? 0}</div>
                      <div className="pm-stat-label">Загружено модов</div>
                    </div>
                  </div>
                  <button
                    className="btn btn-outline pm-logout"
                    onClick={() => {
                      setProfileOpen(false);
                      onLogout();
                    }}
                  >
                    <Icon name="logOut" size={15} /> Выйти
                  </button>
                </div>
              )}
            </>
          ) : (
            <>
              <button className="btn btn-outline" onClick={() => onOpenAuth('login')}>
                Вход
              </button>
              <button className="btn btn-outline btn-gold" onClick={() => onOpenAuth('register')}>
                Регистрация
              </button>
            </>
          )}

          <button
            className="burger"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Меню"
            aria-expanded={menuOpen}
          >
            <Icon name={menuOpen ? 'x' : 'menu'} size={20} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="mobile-nav">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className="mobile-nav-link"
              onClick={() => setMenuOpen(false)}
            >
              {n.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
