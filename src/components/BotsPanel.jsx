import Icon from './Icons.jsx';

export default function BotsPanel({ bots, loading }) {
  return (
    <aside className="side-card">
      <div className="side-head">
        <h3 className="side-title">Роботы</h3>
        <span className="side-badge side-badge-gold">{loading ? '…' : bots.length}</span>
      </div>

      <div className="bots-grid">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bot-item">
                <div className="skeleton" style={{ height: 12, width: '100%' }} />
              </div>
            ))
          : bots.map((b) => (
              <div className="bot-item" key={b.name}>
                <span className="bot-icon">
                  <Icon name="cpu" size={14} />
                </span>
                <div className="bot-info">
                  <span className="bot-name">{b.name}</span>
                  <span className="bot-role">{b.role}</span>
                </div>
              </div>
            ))}
      </div>
    </aside>
  );
}
