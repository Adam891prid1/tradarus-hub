import Icon from './Icons.jsx';
import { CATEGORIES, STATS } from '../data.js';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-eyebrow">
          <span className="hero-dot" />
          GTA · MTA · каталог сообщества
        </div>
        <h1 className="hero-title">
          Ресурсы для вашего сервера —<br />
          <span className="hero-title-accent">в одном каталоге</span>
        </h1>
        <p className="hero-text">
          Скрипты, карты, автомобили и готовые сервера. Проверенные сборки,
          понятные описания и честный рейтинг недели.
        </p>
        <div className="hero-actions">
          <a href="#catalog" className="btn btn-solid">
            Смотреть каталог <Icon name="chevronRight" size={15} />
          </a>
          <a href="#top" className="btn btn-outline">
            Топ недели
          </a>
        </div>
      </div>

      <aside className="hero-side">
        <div className="hero-side-title">Разделы</div>
        {CATEGORIES.map((c) => (
          <a href="#catalog" className="hero-cat" key={c.id}>
            <span className="hero-cat-icon">
              <Icon name={c.icon} size={15} />
            </span>
            <span className="hero-cat-label">{c.label}</span>
            <Icon name="chevronRight" size={14} className="hero-cat-arrow" />
          </a>
        ))}
        <div className="hero-side-foot">{STATS.resources} ресурсов в базе</div>
      </aside>
    </section>
  );
}
