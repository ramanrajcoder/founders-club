import { useEffect, useId, useRef } from 'react';
import { X } from 'lucide-react';

/** Native <dialog>: focus trapping, Escape to close and backdrop come from the browser. */
export default function Modal({ open, onClose, eyebrow, title, className = '', children }) {
  const ref = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={`modal ${className}`}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => event.target === ref.current && onClose()}
    >
      <div className="modal__inner">
        <header className="modal__header">
          <div>
            {eyebrow && <span className="eyebrow">{eyebrow}</span>}
            <h2 id={titleId} className="headline-sm">{title}</h2>
          </div>
          <button type="button" className="icon-button icon-button--bare" aria-label="Close" onClick={onClose}>
            <X size={20} aria-hidden="true" />
          </button>
        </header>
        {open && children}
      </div>
    </dialog>
  );
}
