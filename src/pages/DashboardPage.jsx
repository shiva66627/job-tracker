import { useMemo } from 'react';
import StatCard from '../components/StatCard.jsx';
import StatusBreakdown from '../components/StatusBreakdown.jsx';
import ApplicationTable from '../components/ApplicationTable.jsx';
import EmptyState from '../components/EmptyState.jsx';
import Icon from '../components/Icon.jsx';
import { countByStatus, sortApplications, SORT_NEWEST } from '../utils/applications.js';
import './DashboardPage.css';

const RECENT_LIMIT = 5;

export default function DashboardPage({ applications, onAdd, onEdit, onDelete }) {
  const counts = useMemo(() => countByStatus(applications), [applications]);
  const recent = useMemo(
    () => sortApplications(applications, SORT_NEWEST).slice(0, RECENT_LIMIT),
    [applications],
  );

  const total = applications.length;
  const active = total - counts.Offer - counts.Rejected;
  const offerRate = total === 0 ? 0 : Math.round((counts.Offer / total) * 100);

  return (
    <div className="dashboard">
      <section className="stat-grid" aria-label="Application statistics">
        <StatCard
          label="Total applications"
          value={total}
          icon="briefcase"
          tone="primary"
          hint={`${active} still in progress`}
        />
        <StatCard
          label="Applied"
          value={counts.Applied}
          icon="send"
          tone="applied"
          hint="Awaiting a response"
        />
        <StatCard
          label="Interviews"
          value={counts.Interview}
          icon="users"
          tone="interview"
          hint="Currently interviewing"
        />
        <StatCard
          label="Offers"
          value={counts.Offer}
          icon="award"
          tone="offer"
          hint={`${offerRate}% offer rate`}
        />
      </section>

      <StatusBreakdown counts={counts} total={total} />

      <section className="card" aria-labelledby="recent-title">
        <div className="card__header">
          <div>
            <h2 id="recent-title" className="card__title">
              Recent applications
            </h2>
            <p className="card__subtitle">Your latest {RECENT_LIMIT} applications by date</p>
          </div>
          {total > 0 && (
            <a href="#/applications" className="link-btn">
              View all
              <Icon name="arrowRight" size={16} />
            </a>
          )}
        </div>

        {total === 0 ? (
          <EmptyState
            icon="inbox"
            title="No applications yet"
            description="Start tracking your job search. Add your first application and it will show up here."
            action={
              <button type="button" className="btn btn--primary" onClick={onAdd}>
                <Icon name="plus" />
                Add your first application
              </button>
            }
          />
        ) : (
          <ApplicationTable applications={recent} onEdit={onEdit} onDelete={onDelete} />
        )}
      </section>
    </div>
  );
}
