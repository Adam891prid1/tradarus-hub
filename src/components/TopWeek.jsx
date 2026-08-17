import Icon from './Icons.jsx';
import { categoryMeta, formatNumber, formatDate } from '../data.js';

function TopCard({ r, rank, onOpen }) {
  const meta = categoryMeta(r.category);
  const featured = rank === 1;
  return (
    <article
      className={`top-card ${featured ? 'featured' : ''} card-enter`}
      style={{ '--i': rank - 1 }}
      onClick={() => onOpen(r)}
    >
      <div className="top-rank">{String(rank).padStart(2, '0')}</div>
      <span className={`hot-badge ${featured ? 'hot-badge-lead' : ''}`}>
        <Icon name={featured ? 'award' : 'trendingUp'} size={12} />
        {featured ? 'Лидер недели' : 'HOT'}
      </span>

      <div className="top-card-head">
        <div className="r-icon top-icon">
          <Icon name={meta.icon} size={22} />
        </div>
        <div className="top-card-cat">{meta.label}</div>
      </div>

      <h3 className="top-card-title">{r.title}</h3>
      <p className="top-card-desc">{r.description}</p>

      <div className="top-card-tags">
        {r.tags.map((t) => (
          <span key={t} className="tag">
            {t}
          </span>
        ))}
      </div>

      <div className="top-card-footer">
        <span className="meta-item">
          <Icon name="download" size={13} /> {formatNumber(r.weekly)} за неделю
        </span>
        <button
          className="btn btn-outline btn-sm"
          onClick={(e) => {
            e.stopPropagation();
            onOpen(r);
          }}
        >
          Подробнее <Icon name="chevronRight" size={14} />
        </button>
      </div>
    </article>
  );
}

export default function TopWeek({ items, loading, onOpen }) {
  return (
    <section id="top" className="section top-week">
      <div className="section-head">
        <div className="section-head-main">
          <span className="section-index">01</span>
          <div>
            <h2 className="section-title">Топ недели</h2>
            <p className="section-sub">Самые загружаемые ресурсы за последние 7 дней</p>
          </div>
        </div>
        <span className="section-tag">
          <Icon name="clock" size={13} /> обновлено{' '}
          {formatDate(new Date().toISOString().slice(0, 10))}
        </span>
      </div>

      <div className="top-grid">
        {loading
          ? Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="top-card skeleton-card">
                <div className="skeleton" style={{ height: 18, width: '70%' }} />
                <div className="skeleton" style={{ height: 12, width: '90%' }} />
                <div className="skeleton" style={{ height: 12, width: '50%' }} />
              </div>
            ))
          : items.map((r, i) => <TopCard key={r.id} r={r} rank={i + 1} onOpen={onOpen} />)}
      </div>
    </section>
  );
}
