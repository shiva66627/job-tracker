import Modal from './Modal.jsx';
import Icon from './Icon.jsx';
import './ConfirmDialog.css';

export default function ConfirmDialog({
  title,
  message,
  confirmLabel = 'Delete',
  cancelLabel = 'Cancel',
  onConfirm,
  onCancel,
}) {
  return (
    <Modal title={title} onClose={onCancel} size="sm">
      <div className="modal__body confirm">
        <span className="confirm__icon">
          <Icon name="alert" size={22} />
        </span>
        <p className="confirm__message">{message}</p>
      </div>
      <div className="modal__footer">
        {/* Focus the safe option by default so Enter doesn't delete by accident. */}
        <button type="button" className="btn btn--secondary" onClick={onCancel} autoFocus>
          {cancelLabel}
        </button>
        <button type="button" className="btn btn--danger" onClick={onConfirm}>
          {confirmLabel}
        </button>
      </div>
    </Modal>
  );
}
