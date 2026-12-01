export const STATUSES = ['Applied', 'Assessment', 'Interview', 'Offer', 'Rejected'];

export const DEFAULT_STATUS = 'Applied';

export const STATUS_FILTER_ALL = 'All';

/** Lower-case slug used to build CSS class names, e.g. "badge--interview". */
export function getStatusSlug(status) {
  return String(status).toLowerCase();
}
