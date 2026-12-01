import { STATUSES, STATUS_FILTER_ALL } from '../constants/statuses.js';

const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const URL_SCHEME_PATTERN = /^[a-z][a-z\d+.-]*:\/\//i;

export const SORT_NEWEST = 'newest';
export const SORT_OLDEST = 'oldest';

export function createId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

/** Today's date in the user's local time zone as YYYY-MM-DD. */
export function getTodayISO() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

function parseISODate(value) {
  const [year, month, day] = value.split('-').map(Number);
  return { year, month, day, date: new Date(year, month - 1, day) };
}

export function isValidISODate(value) {
  if (typeof value !== 'string' || !ISO_DATE_PATTERN.test(value)) return false;
  const { year, month, day, date } = parseISODate(value);
  return (
    date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day
  );
}

const dateFormatter = new Intl.DateTimeFormat(undefined, {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
});

export function formatDate(value) {
  if (!isValidISODate(value)) return '—';
  return dateFormatter.format(parseISODate(value).date);
}

/** Adds https:// when the user typed a bare domain such as "careers.acme.com/job/1". */
export function normalizeUrl(value) {
  const trimmed = String(value ?? '').trim();
  if (!trimmed) return '';
  return URL_SCHEME_PATTERN.test(trimmed) ? trimmed : `https://${trimmed}`;
}

export function isValidUrl(value) {
  try {
    const url = new URL(value);
    return (url.protocol === 'http:' || url.protocol === 'https:') && url.hostname.includes('.');
  } catch {
    return false;
  }
}

export function filterApplications(applications, { query = '', status = STATUS_FILTER_ALL } = {}) {
  const term = query.trim().toLowerCase();
  return applications.filter((app) => {
    if (status !== STATUS_FILTER_ALL && app.status !== status) return false;
    if (!term) return true;
    return app.company.toLowerCase().includes(term) || app.role.toLowerCase().includes(term);
  });
}

export function sortApplications(applications, order = SORT_NEWEST) {
  const direction = order === SORT_OLDEST ? 1 : -1;
  return [...applications].sort((a, b) => {
    const byDate = a.appliedDate.localeCompare(b.appliedDate);
    const result = byDate !== 0 ? byDate : a.createdAt - b.createdAt;
    return result * direction;
  });
}

export function countByStatus(applications) {
  const counts = Object.fromEntries(STATUSES.map((status) => [status, 0]));
  for (const app of applications) {
    if (app.status in counts) counts[app.status] += 1;
  }
  return counts;
}

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim() !== '';
}

/**
 * Validates data read from localStorage. Anything malformed (manually edited,
 * from an older version, etc.) is dropped rather than crashing the UI, and
 * unsafe URLs (e.g. javascript:) are cleared so they can never be rendered as links.
 */
export function sanitizeApplications(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(
      (item) =>
        item !== null &&
        typeof item === 'object' &&
        isNonEmptyString(item.id) &&
        isNonEmptyString(item.company) &&
        isNonEmptyString(item.role) &&
        STATUSES.includes(item.status) &&
        isValidISODate(item.appliedDate),
    )
    .map((item) => {
      const createdAt = Number.isFinite(item.createdAt) ? item.createdAt : 0;
      return {
        id: item.id,
        company: item.company,
        role: item.role,
        location: typeof item.location === 'string' ? item.location : '',
        appliedDate: item.appliedDate,
        url: typeof item.url === 'string' && isValidUrl(item.url) ? item.url : '',
        notes: typeof item.notes === 'string' ? item.notes : '',
        status: item.status,
        createdAt,
        updatedAt: Number.isFinite(item.updatedAt) ? item.updatedAt : createdAt,
      };
    });
}
