import { useEffect, useMemo, useState } from 'react';
import Icon from './Icons.jsx';
import ResourceCard from './ResourceCard.jsx';
import { CATEGORIES } from '../data.js';

const SORTS = [
  { id: 'new', label: 'Новое' },
  { id: 'popular', label: 'Популярное' },
  { id: 'name', label: 'По названию' },
];

export default function Catalog({ resources, loading, onOpen }) {
  const [query, setQuery] = useState('');
  const [debounced, setDebounced] = useState('');
  const [sort, setSort] = useState('new');
  const [cats, setCats] = useState([]);

  // Дебаунс поиска (300 мс)
  useEffect(() => {
    const t = setTimeout(() => setDebounced(query), 300);
    return () => clearTimeout(t);
  }, [query]);

  const filtered = useMemo(() => {
    const q = debounced.trim().toLowerCase();
    let list = resources.filter((r) => {
      const okQ =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.tags.some((t) => t.toLowerCase().includes(q));
      const okC = cats.length === 0 || cats.includes(r.category);
      return okQ && okC;
    });

    list = [...list].sort((a, b) => {
      if (sort === 'new') return new Date(b.dateAdded) - new Date(a.dateAdded);
      if (sort === 'popular') return b.downloads - a.downloads;
      return a.title.localeCompare(b.title, 'ru');
    });
    return list;
  }, [resources, debounced, sort, cats]);

  const toggleCat = (id) =>
    setCats((prev) => (prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]));

  return (
    <section id="catalog" className="section">
      <div className="section-head">
        <div className="section-head-main">
          <span className="section-index">02</span>
          <div>
            <h2 className="section-title">Каталог ресурсов</h2>
            <p className="section-sub">
              Скрипты, карты, автомобили и сервера · {resources.length} в базе
            </p>
          </div>
        </div>
      </div>

      <div className="toolbar">
        <div className="search">
          <Icon name="search" size={16} className="search-icon" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск по названию или тегам…"
            aria-label="Поиск"
          />
          {query && (
            <button className="search-clear" onClick={() => setQuery('')} aria-label="Очистить">
              <Icon name="x" size={14} />
            </button>
          )}
        </div>

        <div className="sort-tabs" role="tablist" aria-label="Сортировка">
          {SORTS.map((s) => (
            <button
              key={s.id}
              className={`sort-tab ${sort === s.id ? 'active' : ''}`}
              onClick={() => setSort(s.id)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="chips">
        <button className={`chip ${cats.length === 0 ? 'active' : ''}`} onClick={() => setCats([])}>
          Все
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            className={`chip ${cats.includes(c.id) ? 'active' : ''}`}
            onClick={() => toggleCat(c.id)}
          >
            <Icon name={c.icon} size={13} /> {c.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="catalog-grid">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="r-card skeleton-card">
              <div className="skeleton" style={{ height: 16, width: '62%' }} />
              <div className="skeleton" style={{ height: 12, width: '88%' }} />
              <div className="skeleton" style={{ height: 12, width: '44%' }} />
              <div className="skeleton" style={{ height: 30, width: '100%', marginTop: 6 }} />
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="empty">
          <Icon name="inbox" size={30} />
          <p>Ничего не найдено</p>
          <span>Попробуйте изменить запрос или сбросить фильтры</span>
        </div>
      ) : (
        <div className="catalog-grid" key={`${sort}-${cats.join('-')}-${debounced}`}>
          {filtered.map((r, i) => (
            <ResourceCard key={r.id} r={r} index={i} onOpen={onOpen} />
          ))}
        </div>
      )}
    </section>
  );
}
