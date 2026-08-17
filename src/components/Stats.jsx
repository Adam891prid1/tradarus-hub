import Icon from './Icons.jsx';

const ITEMS = [
  { key: 'users', label: 'Пользователей', icon: 'users' },
  { key: 'bots', label: 'Роботов', icon: 'cpu' },
  { key: 'resources', label: 'Ресурсов', icon: 'package' },
];

export default function Stats({ stats }) {
  return (
    <section className="stats">
      {ITEMS.map((item, i) => (
        <div className="stat" key={item.key}>
          <span className="stat-icon">
            <Icon name={item.icon} size={17} />
          </span>
          <div className="stat-value">{stats[item.key]}</div>
          <div className="stat-label">{item.label}</div>
          {i < ITEMS.length - 1 && <span className="stat-divider" aria-hidden="true" />}
        </div>
      ))}
    </section>
  );
}
