import Icon from './Icons.jsx';
import { categoryMeta, formatNumber, formatDate } from '../data.js';

export default function ResourceModal({ r, onClose }) {
  if (!r) return null;
  const meta = categoryMeta(r.category);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal resource-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Закрыть">
          <Icon name="x" size={18} />
        </button>

        <div className="rm-head">
          <div className="r-icon rm-icon">
            <Icon name={meta.icon} size={26} />
          </div>
          <div>
            <div className="rm-cat">
              {meta.label} · v{r.version}
            </div>
            <h2 className="rm-title">{r.title}</h2>
            <div className="rm-author">Автор: {r.author}</div>
          </div>
        </div>

        <div className="rm-tags">
          {r.tags.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>

        <p className="rm-about">{r.about}</p>

        <div className="rm-meta">
          <div className="rm-meta-item">
            <Icon name="download" size={15} />
            <div>
              <div className="rm-meta-value">{formatNumber(r.downloads)}</div>
              <div className="rm-meta-label">Загрузок</div>
            </div>
          </div>
          <div className="rm-meta-item">
            <Icon name="star" size={15} />
            <div>
              <div className="rm-meta-value">{r.rating.toFixed(1)}</div>
              <div className="rm-meta-label">Рейтинг</div>
            </div>
          </div>
          <div className="rm-meta-item">
            <Icon name="calendar" size={15} />
            <div>
              <div className="rm-meta-value">{formatDate(r.dateAdded)}</div>
              <div className="rm-meta-label">Добавлено</div>
            </div>
          </div>
          <div className="rm-meta-item">
            <Icon name="activity" size={15} />
            <div>
              <div className="rm-meta-value">{formatNumber(r.weekly)}</div>
              <div className="rm-meta-label">За неделю</div>
            </div>
          </div>
        </div>

        <div className="rm-actions">
          <button className="btn btn-solid">
            <Icon name="download" size={15} /> Скачать
          </button>
          <button className="btn btn-outline" onClick={onClose}>
            Закрыть
          </button>
        </div>
      </div>
    </div>
  );
}
