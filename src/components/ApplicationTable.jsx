import Icon from './Icon.jsx';
import StatusBadge from './StatusBadge.jsx';
import { formatDate } from '../utils/applications.js';
import './ApplicationTable.css';

function ApplicationRow({ application, onEdit, onDelete }) {
  const { company, role, location, appliedDate, url, notes, status } = application;

  return (
    <tr>
      <td className="cell-company" data-label="Company">
        <div className="company">
          <span className="company__avatar" aria-hidden="true">
            {company.charAt(0).toUpperCase()}
          </span>
          <div className="company__text">
            <span className="cell-primary">{company}</span>
            {url && (
              <a className="company__link" href={url} target="_blank" rel="noopener noreferrer">
                View posting
                <Icon name="external" size={12} />
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            )}
          </div>
        </div>
      </td>
      <td data-label="Role">
        <div className="cell-stack">
          <span className="cell-primary">{role}</span>
          {notes && (
            <span className="cell-notes" title={notes}>
              {notes}
            </span>
          )}
        </div>
      </td>
      <td data-label="Location">
        <span className={location ? '' : 'muted'}>{location || '—'}</span>
      </td>
      <td data-label="Applied" className="cell-date">
        <time dateTime={appliedDate}>{formatDate(appliedDate)}</time>
      </td>
      <td data-label="Status">
        <StatusBadge status={status} />
      </td>
      <td className="cell-actions">
        <div className="row-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={() => onEdit(application)}
            aria-label={`Edit ${role} at ${company}`}
            title="Edit"
          >
            <Icon name="edit" size={16} />
          </button>
          <button
            type="button"
            className="icon-btn icon-btn--danger"
            onClick={() => onDelete(application)}
            aria-label={`Delete ${role} at ${company}`}
            title="Delete"
          >
            <Icon name="trash" size={16} />
          </button>
        </div>
      </td>
    </tr>
  );
}

export default function ApplicationTable({ applications, onEdit, onDelete }) {
  return (
    <div className="table-wrapper">
      <table className="app-table">
        <thead>
          <tr>
            <th scope="col">Company</th>
            <th scope="col">Role</th>
            <th scope="col">Location</th>
            <th scope="col">Applied</th>
            <th scope="col">Status</th>
            <th scope="col">
              <span className="visually-hidden">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {applications.map((application) => (
            <ApplicationRow
              key={application.id}
              application={application}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
