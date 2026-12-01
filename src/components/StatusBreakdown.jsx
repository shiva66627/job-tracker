import { STATUSES, getStatusSlug } from '../constants/statuses.js';
import './StatusBreakdown.css';

function percentage(count, total) {
  return total === 0 ? 0 : Math.round((count / total) * 100);
}

export default function StatusBreakdown({ counts, total }) {
  const summary = STATUSES.map((status) => `${status}: ${counts[status]}`).join(', ');

  return (
    <section className="card" aria-labelledby="breakdown-title">
      <div className="card__header">
        <div>
          <h2 id="breakdown-title" className="card__title">
            Status breakdown
          </h2>
          <p className="card__subtitle">Where each application currently stands</p>
        </div>
      </div>

      <div className="card__body">
        <div className="breakdown__bar" role="img" aria-label={`Status breakdown. ${summary}`}>
          {STATUSES.filter((status) => counts[status] > 0).map((status) => (
            <span
              key={status}
              className={`breakdown__segment status-fill--${getStatusSlug(status)}`}
              style={{ width: `${(counts[status] / total) * 100}%` }}
              title={`${status}: ${counts[status]}`}
            />
          ))}
        </div>

        <ul className="breakdown__legend">
          {STATUSES.map((status) => (
            <li key={status} className="breakdown__item">
              <span className="breakdown__item-head">
                <span
                  className={`breakdown__swatch status-fill--${getStatusSlug(status)}`}
                  aria-hidden="true"
                />
                {status}
              </span>
              <span className="breakdown__count">
                {counts[status]}
                <span className="breakdown__pct">{percentage(counts[status], total)}%</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
