import Icon from './Icons.jsx';
import { categoryMeta } from '../data.js';

export default function ViewHistory({ items, onOpen, onClear }) {
  if (!items.length) return null;

  return (
    <div className="history-bar">
      <span className="history-label">
        <Icon name="eye" size={14} /> Недавно просмотрено
      </span>
      <div className="history-items">
        {items.map((r) => (
          <button className="history-item" key={r.id} onClick={() => onOpen(r)} title={r.title}>
            <span className="history-icon">
              <Icon name={categoryMeta(r.category).icon} size={13} />
            </span>
            <span className="history-title">{r.title}</span>
          </button>
        ))}
      </div>
      <button className="history-clear" onClick={onClear} aria-label="Очистить историю">
        <Icon name="x" size={14} />
      </button>
    </div>
  );
}
