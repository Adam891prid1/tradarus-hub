import Icon from './Icons.jsx';
import { categoryMeta, formatNumber, formatDate } from '../data.js';

export default function ResourceCard({ r, index = 0, onOpen }) {
  const meta = categoryMeta(r.category);
  return (
    <article className="r-card card-enter" style={{ '--i': index }} onClick={() => onOpen(r)}>
      <div className="r-head">
        <div className="r-icon">
          <Icon name={meta.icon} size={20} />
        </div>
        <div className="r-titlewrap">
          <h3 className="r-title">{r.title}</h3>
          <div className="r-tags">
            {r.tags.map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      <p className="r-desc">{r.description}</p>

      <div className="r-meta">
        <span className="meta-item">
          <Icon name="download" size={13} /> {formatNumber(r.downloads)}
        </span>
        <span className="meta-item">
          <Icon name="star" size={13} /> {r.rating.toFixed(1)}
        </span>
        <span className="meta-item">
          <Icon name="calendar" size={13} /> {formatDate(r.dateAdded)}
        </span>
      </div>

      <div className="r-footer">
        <button
          className="r-btn"
          onClick={(e) => {
            e.stopPropagation();
            onOpen(r);
          }}
        >
          Подробнее <Icon name="chevronRight" size={14} />
        </button>
        <span className="r-version">v{r.version}</span>
      </div>
    </article>
  );
}
