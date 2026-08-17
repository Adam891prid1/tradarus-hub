import { useState } from 'react';
import Icon from './Icons.jsx';
import { DEMO_ACCOUNT } from '../data.js';

const loadAccounts = () => {
  try {
    return JSON.parse(localStorage.getItem('th_accounts') || '[]');
  } catch {
    return [];
  }
};
const saveAccounts = (a) => localStorage.setItem('th_accounts', JSON.stringify(a));
const toPublic = (a) => ({
  nick: a.nick,
  email: a.email,
  joined: a.joined,
  mods: a.mods ?? 0,
  tone: a.tone ?? 0,
});

export default function AuthModal({ mode, onClose, onAuth }) {
  const [tab, setTab] = useState(mode);
  const [nick, setNick] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const submit = (e) => {
    e.preventDefault();
    setError('');
    const n = nick.trim();
    if (!n || !password) {
      setError('Заполните ник и пароль');
      return;
    }

    if (tab === 'register') {
      if (!email.includes('@')) {
        setError('Введите корректный email');
        return;
      }
      const accounts = loadAccounts();
      if (accounts.some((a) => a.nick.toLowerCase() === n.toLowerCase())) {
        setError('Этот ник уже занят');
        return;
      }
      const account = {
        nick: n,
        email: email.trim(),
        password,
        joined: new Date().toISOString().slice(0, 10),
        mods: 0,
        tone: Math.floor(Math.random() * 7),
      };
      saveAccounts([...accounts, account]);
      onAuth(toPublic(account));
    } else {
      let account = null;
      if (n.toLowerCase() === DEMO_ACCOUNT.nick && password === DEMO_ACCOUNT.password) {
        account = DEMO_ACCOUNT;
      } else {
        account = loadAccounts().find(
          (a) => a.nick.toLowerCase() === n.toLowerCase() && a.password === password,
        );
      }
      if (!account) {
        setError('Неверный ник или пароль');
        return;
      }
      onAuth(toPublic(account));
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal auth-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Закрыть">
          <Icon name="x" size={18} />
        </button>

        <div className="auth-tabs">
          <button
            className={`auth-tab ${tab === 'login' ? 'active' : ''}`}
            onClick={() => {
              setTab('login');
              setError('');
            }}
          >
            Вход
          </button>
          <button
            className={`auth-tab ${tab === 'register' ? 'active' : ''}`}
            onClick={() => {
              setTab('register');
              setError('');
            }}
          >
            Регистрация
          </button>
        </div>

        <h2 className="modal-title">{tab === 'login' ? 'С возвращением' : 'Создать аккаунт'}</h2>

        <form onSubmit={submit}>
          <label className="field">
            <span>Ник</span>
            <input
              value={nick}
              onChange={(e) => setNick(e.target.value)}
              placeholder="Ваш ник"
              autoFocus
            />
          </label>

          {tab === 'register' && (
            <label className="field">
              <span>Email</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="mail@example.com"
              />
            </label>
          )}

          <label className="field">
            <span>Пароль</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </label>

          {error && <p className="auth-error">{error}</p>}

          <button type="submit" className="btn btn-solid auth-submit">
            {tab === 'login' ? 'Войти' : 'Зарегистрироваться'}
          </button>
        </form>

        {tab === 'login' && (
          <p className="auth-hint">
            Демо-доступ: ник <b>demo</b> · пароль <b>demo</b>
          </p>
        )}
      </div>
    </div>
  );
}
