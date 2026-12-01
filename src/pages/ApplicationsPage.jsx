import { useMemo, useState } from 'react';
import ApplicationFilters from '../components/ApplicationFilters.jsx';
import ApplicationTable from '../components/ApplicationTable.jsx';
import EmptyState from '../components/EmptyState.jsx';
import Icon from '../components/Icon.jsx';
import { STATUS_FILTER_ALL } from '../constants/statuses.js';
import {
  countByStatus,
  filterApplications,
  sortApplications,
  SORT_NEWEST,
} from '../utils/applications.js';

export default function ApplicationsPage({ applications, onAdd, onEdit, onDelete }) {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState(STATUS_FILTER_ALL);
  const [sortOrder, setSortOrder] = useState(SORT_NEWEST);

  const statusCounts = useMemo(() => countByStatus(applications), [applications]);
  const visible = useMemo(
    () => sortApplications(filterApplications(applications, { query, status }), sortOrder),
    [applications, query, status, sortOrder],
  );

  function clearFilters() {
    setQuery('');
    setStatus(STATUS_FILTER_ALL);
  }

  if (applications.length === 0) {
    return (
      <section className="card">
        <EmptyState
          icon="inbox"
          title="No applications yet"
          description="Every job you apply for will be listed here, so you can search, filter and update its status."
          action={
            <button type="button" className="btn btn--primary" onClick={onAdd}>
              <Icon name="plus" />
              Add application
            </button>
          }
        />
      </section>
    );
  }

  return (
    <section className="card" aria-labelledby="applications-title">
      <div className="card__header">
        <div>
          <h2 id="applications-title" className="card__title">
            All applications
          </h2>
          <p className="card__subtitle" aria-live="polite">
            Showing {visible.length} of {applications.length}
          </p>
        </div>
      </div>

      <ApplicationFilters
        query={query}
        onQueryChange={setQuery}
        status={status}
        onStatusChange={setStatus}
        sortOrder={sortOrder}
        onSortChange={setSortOrder}
        statusCounts={statusCounts}
        totalCount={applications.length}
      />

      {visible.length > 0 ? (
        <ApplicationTable applications={visible} onEdit={onEdit} onDelete={onDelete} />
      ) : (
        <EmptyState
          icon="search"
          title="No matching applications"
          description="Nothing matches your current search or status filter. Try different keywords or clear the filters."
          action={
            <button type="button" className="btn btn--secondary" onClick={clearFilters}>
              Clear filters
            </button>
          }
        />
      )}
    </section>
  );
}
