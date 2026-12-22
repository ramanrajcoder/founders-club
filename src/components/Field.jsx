/** Labelled form control with hint and error messaging. */
export default function Field({ id, label, error, hint, icon: Icon, as = 'input', mono, children, ...props }) {
  const Control = as;
  const messageId = `${id}-message`;

  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>{label}</label>
      <div className="field__wrap">
        {Icon && <Icon className="field__icon" size={18} aria-hidden="true" />}
        <Control
          id={id}
          name={id}
          className={`field__control${Icon ? ' field__control--icon' : ''}${mono ? ' mono' : ''}`}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? messageId : undefined}
          {...props}
        >
          {children}
        </Control>
      </div>
      {(error || hint) && (
        <span id={messageId} className={error ? 'field__error' : 'field__hint'}>{error || hint}</span>
      )}
    </div>
  );
}
