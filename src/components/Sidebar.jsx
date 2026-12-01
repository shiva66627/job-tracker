import { useEffect } from 'react';
import Icon from './Icon.jsx';
import { NAV_ITEMS } from '../constants/navigation.js';
import './Sidebar.css';

export default function Sidebar({ currentView, isOpen, onClose, applicationCount }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <>
      <div
        className={`sidebar-backdrop${isOpen ? ' is-visible' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className={`sidebar${isOpen ? ' sidebar--open' : ''}`} aria-label="Main navigation">
        <div className="sidebar__brand">
          <span className="sidebar__logo">
            <Icon name="briefcase" size={18} />
          </span>
          <span className="sidebar__name">JobTrack</span>
          <button
            type="button"
            className="icon-btn sidebar__close"
            onClick={onClose}
            aria-label="Close navigation"
          >
            <Icon name="close" />
          </button>
        </div>

        <p className="sidebar__section-label">Menu</p>
        <nav>
          <ul className="sidebar__nav">
            {NAV_ITEMS.map((item) => {
              const isActive = item.id === currentView;
              return (
                <li key={item.id}>
                  <a
                    href={`#/${item.id}`}
                    className={`sidebar__link${isActive ? ' sidebar__link--active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={onClose}
                  >
                    <Icon name={item.icon} />
                    <span>{item.label}</span>
                    {item.id === 'applications' && (
                      <span className="sidebar__count">{applicationCount}</span>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="sidebar__footer">
          <strong>Stored locally</strong>
          <span>Your applications are saved in this browser and never leave your device.</span>
        </div>
      </aside>
    </>
  );
}
