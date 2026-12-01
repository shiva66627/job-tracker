import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage.js';
import { createId, sanitizeApplications } from '../utils/applications.js';

export const STORAGE_KEY = 'job-tracker.applications.v1';
const EMPTY_LIST = [];

export function useApplications() {
  const [applications, setApplications, storageError] = useLocalStorage(
    STORAGE_KEY,
    EMPTY_LIST,
    sanitizeApplications,
  );

  const addApplication = useCallback(
    (data) => {
      const now = Date.now();
      const application = { ...data, id: createId(), createdAt: now, updatedAt: now };
      setApplications((prev) => [application, ...prev]);
    },
    [setApplications],
  );

  const updateApplication = useCallback(
    (id, data) => {
      const now = Date.now();
      setApplications((prev) =>
        prev.map((app) => (app.id === id ? { ...app, ...data, id, updatedAt: now } : app)),
      );
    },
    [setApplications],
  );

  const deleteApplication = useCallback(
    (id) => {
      setApplications((prev) => prev.filter((app) => app.id !== id));
    },
    [setApplications],
  );

  return { applications, addApplication, updateApplication, deleteApplication, storageError };
}
