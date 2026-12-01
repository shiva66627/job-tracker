import Icon from './Icon.jsx';
import './TopBar.css';

export default function TopBar({ title, subtitle, onMenuClick, onAdd }) {
  return (
    <header className="topbar">
      <button
        type="button"
        className="icon-btn topbar__menu"
        onClick={onMenuClick}
        aria-label="Open navigation"
      >
        <Icon name="menu" size={20} />
      </button>

      <div className="topbar__titles">
        <h1 className="topbar__title">{title}</h1>
        <p className="topbar__subtitle">{subtitle}</p>
      </div>

      <button
        type="button"
        className="btn btn--primary topbar__add"
        onClick={onAdd}
        aria-label="Add application"
      >
        <Icon name="plus" />
        <span className="topbar__add-label">Add application</span>
      </button>
    </header>
  );
}
