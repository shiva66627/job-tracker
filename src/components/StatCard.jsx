import Icon from './Icon.jsx';
import './StatCard.css';

export default function StatCard({ label, value, icon, tone = 'primary', hint }) {
  return (
    <article className={`stat-card stat-card--${tone}`}>
      <div className="stat-card__content">
        <p className="stat-card__label">{label}</p>
        <p className="stat-card__value">{value}</p>
        {hint && <p className="stat-card__hint">{hint}</p>}
      </div>
      <span className="stat-card__icon">
        <Icon name={icon} size={20} />
      </span>
    </article>
  );
}
