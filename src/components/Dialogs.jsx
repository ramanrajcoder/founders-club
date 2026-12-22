import { useState } from 'react';
import { Link } from 'react-router-dom';
import Modal from './Modal.jsx';
import Field from './Field.jsx';

function LoginForm({ onClose }) {
  const [errors, setErrors] = useState({});
  const [checked, setChecked] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const next = {};
    if (!data.get('login-id').trim()) next.id = 'Enter your member ID or email.';
    if (!data.get('login-passcode')) next.passcode = 'Enter your passcode.';
    setErrors(next);
    // Integration point: authenticate against the member API here.
    setChecked(Object.keys(next).length === 0);
  }

  return (
    <form className="modal__body" onSubmit={handleSubmit} noValidate>
      <Field id="login-id" label="Member ID or Email" placeholder="FC-000128" mono error={errors.id} autoComplete="username" />
      <Field id="login-passcode" label="Passcode" type="password" placeholder="••••••••" error={errors.passcode} autoComplete="current-password" />
      <p className="modal__feedback" role="status">
        {checked && 'Demonstration only: you have not been signed in. Member authentication is not yet connected.'}
      </p>
      <footer className="modal__footer">
        <button type="button" className="btn btn--quiet" onClick={onClose}>Close</button>
        <button type="submit" className="btn btn--primary">Enter Portal</button>
      </footer>
    </form>
  );
}

export function LoginModal({ open, onClose }) {
  return (
    <Modal open={open} onClose={onClose} eyebrow="Private Portal" title="Member Login">
      <LoginForm onClose={onClose} />
    </Modal>
  );
}

/** Honest placeholder for destinations that do not exist yet. */
export function NoticeModal({ notice, onClose }) {
  return (
    <Modal open={Boolean(notice)} onClose={onClose} eyebrow={notice?.eyebrow} title={notice?.title ?? ''}>
      <div className="modal__body">
        <p className="muted">{notice?.body}</p>
        <footer className="modal__footer">
          <button type="button" className="btn btn--quiet" onClick={onClose}>Close</button>
          <Link to="/apply" className="btn btn--primary" onClick={onClose}>Apply for Membership</Link>
        </footer>
      </div>
    </Modal>
  );
}
