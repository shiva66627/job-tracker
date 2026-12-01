import { useId } from 'react';
import Icon from './Icon.jsx';
import { STATUSES, STATUS_FILTER_ALL } from '../constants/statuses.js';
import { SORT_NEWEST, SORT_OLDEST } from '../utils/applications.js';
import './ApplicationFilters.css';

export default function ApplicationFilters({
  query,
  onQueryChange,
  status,
  onStatusChange,
  sortOrder,
  onSortChange,
  statusCounts,
  totalCount,
}) {
  const id = useId();

  return (
    <div className="filters" role="search">
      <div className="filters__search">
        <label htmlFor={`${id}-search`} className="visually-hidden">
          Search by company or role
        </label>
        <Icon name="search" size={16} />
        <input
          id={`${id}-search`}
          className="input"
          type="search"
          placeholder="Search by company or role…"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          autoComplete="off"
        />
      </div>

      <div className="filters__select">
        <label htmlFor={`${id}-status`}>Status</label>
        <select
          id={`${id}-status`}
          className="select"
          value={status}
          onChange={(event) => onStatusChange(event.target.value)}
        >
          <option value={STATUS_FILTER_ALL}>{`All statuses (${totalCount})`}</option>
          {STATUSES.map((item) => (
            <option key={item} value={item}>
              {`${item} (${statusCounts[item]})`}
            </option>
          ))}
        </select>
      </div>

      <div className="filters__select">
        <label htmlFor={`${id}-sort`}>Sort</label>
        <select
          id={`${id}-sort`}
          className="select"
          value={sortOrder}
          onChange={(event) => onSortChange(event.target.value)}
        >
          <option value={SORT_NEWEST}>Newest first</option>
          <option value={SORT_OLDEST}>Oldest first</option>
        </select>
      </div>
    </div>
  );
}
