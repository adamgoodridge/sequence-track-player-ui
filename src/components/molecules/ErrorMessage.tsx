import React from 'react';

interface ErrorMessageProps {
  message: string;
  variant?: 'danger' | 'warning' | 'info';
  dismissible?: boolean;
  onDismiss?: () => void;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({
  message,
  variant = 'danger',
  dismissible = false,
  onDismiss
}) => {
  const alertClass = `alert alert-${variant}`;
  const dismissibleClass = dismissible ? 'alert-dismissible' : '';
  const classes = [alertClass, dismissibleClass]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} role="alert">
      {message}
      {dismissible && (
        <button
          type="button"
          className="btn-close"
          aria-label="Close"
          onClick={onDismiss}
        ></button>
      )}
    </div>
  );
};

export default ErrorMessage;
