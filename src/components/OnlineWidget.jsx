import Avatar from './Avatar.jsx';

export default function OnlineWidget({ users, loading }) {
  return (
    <aside id="online" className="side-card">
      <div className="side-head">
        <h3 className="side-title">Сейчас на сайте</h3>
        <span className="side-badge">{loading ? '…' : users.length}</span>
      </div>

      <div className="online-list">
        {loading
          ? Array.from({ length: 7 }).map((_, i) => (
              <div key={i} className="online-item">
                <div className="skeleton skeleton-circle" />
                <div className="online-info">
                  <div className="skeleton" style={{ height: 12, width: 70 }} />
                  <div className="skeleton" style={{ height: 10, width: 96 }} />
                </div>
              </div>
            ))
          : users.map((u) => (
              <div className="online-item" key={u.nick}>
                <Avatar name={u.nick} tone={u.tone} size={30} />
                <div className="online-info">
                  <span className="online-nick">{u.nick}</span>
                  <span className="online-time">
                    <span className={`dot ${u.lastSeen === 'онлайн' ? 'dot-online' : ''}`} />
                    {u.lastSeen}
                  </span>
                </div>
              </div>
            ))}
      </div>
    </aside>
  );
}
