import { getStatusSlug } from '../constants/statuses.js';
import './StatusBadge.css';

export default function StatusBadge({ status }) {
  return (
    <span className={`badge badge--${getStatusSlug(status)}`}>
      <span className="badge__dot" aria-hidden="true" />
      {status}
    </span>
  );
}
