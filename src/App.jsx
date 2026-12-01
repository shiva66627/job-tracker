import { useCallback, useEffect, useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import TopBar from './components/TopBar.jsx';
import Modal from './components/Modal.jsx';
import ApplicationForm from './components/ApplicationForm.jsx';
import ConfirmDialog from './components/ConfirmDialog.jsx';
import Icon from './components/Icon.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import ApplicationsPage from './pages/ApplicationsPage.jsx';
import { useApplications } from './hooks/useApplications.js';
import { useHashRoute } from './hooks/useHashRoute.js';
import { NAV_ITEMS } from './constants/navigation.js';
import './App.css';

export default function App() {
  const view = useHashRoute();
  const { applications, addApplication, updateApplication, deleteApplication, storageError } =
    useApplications();

  const [isSidebarOpen, setSidebarOpen] = useState(false);
  // null when closed, otherwise { mode: 'add' } or { mode: 'edit', application }
  const [editor, setEditor] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);

  const page = NAV_ITEMS.find((item) => item.id === view);

  useEffect(() => {
    document.title = `${page.title} · JobTrack`;
    window.scrollTo(0, 0);
  }, [page]);

  const closeSidebar = useCallback(() => setSidebarOpen(false), []);
  const openAddForm = useCallback(() => setEditor({ mode: 'add' }), []);
  const openEditForm = useCallback((application) => setEditor({ mode: 'edit', application }), []);
  const closeEditor = useCallback(() => setEditor(null), []);
  const requestDelete = useCallback((application) => setPendingDelete(application), []);
  const cancelDelete = useCallback(() => setPendingDelete(null), []);

  function handleSave(values) {
    if (editor?.mode === 'edit') {
      updateApplication(editor.application.id, values);
    } else {
      addApplication(values);
    }
    setEditor(null);
  }

  function confirmDelete() {
    deleteApplication(pendingDelete.id);
    setPendingDelete(null);
  }

  const pageProps = {
    applications,
    onAdd: openAddForm,
    onEdit: openEditForm,
    onDelete: requestDelete,
  };

  return (
    <div className="app">
      <Sidebar
        currentView={view}
        isOpen={isSidebarOpen}
        onClose={closeSidebar}
        applicationCount={applications.length}
      />

      <div className="app__main">
        <TopBar
          title={page.title}
          subtitle={page.subtitle}
          onMenuClick={() => setSidebarOpen(true)}
          onAdd={openAddForm}
        />

        <main className="app__content">
          {storageError && (
            <div className="alert" role="alert">
              <Icon name="alert" />
              <span>{storageError}</span>
            </div>
          )}
          {view === 'applications' ? <ApplicationsPage {...pageProps} /> : <DashboardPage {...pageProps} />}
        </main>
      </div>

      {editor && (
        <Modal
          title={editor.mode === 'edit' ? 'Edit application' : 'Add application'}
          onClose={closeEditor}
        >
          <ApplicationForm
            application={editor.application}
            submitLabel={editor.mode === 'edit' ? 'Save changes' : 'Add application'}
            onSubmit={handleSave}
            onCancel={closeEditor}
          />
        </Modal>
      )}

      {pendingDelete && (
        <ConfirmDialog
          title="Delete application?"
          message={
            <>
              Are you sure you want to delete your application for{' '}
              <strong>{pendingDelete.role}</strong> at <strong>{pendingDelete.company}</strong>?
              This cannot be undone.
            </>
          }
          confirmLabel="Delete"
          onConfirm={confirmDelete}
          onCancel={cancelDelete}
        />
      )}
    </div>
  );
}
