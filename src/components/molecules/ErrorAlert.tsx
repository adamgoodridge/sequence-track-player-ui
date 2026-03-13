import React from 'react';
import type { ErrorAlertProps } from '@types';
import { BootStrapButton } from '..';


const ErrorAlert: React.FC<ErrorAlertProps> = ({
  title = "Error",
  errorDetails,
  onRetry,
  retryText = "Retry",
  variant = 'danger',
  showRetry = true
}) => {
  const handleRetry = () => {
    if (onRetry) {
      onRetry();
    } else {
      window.location.reload();
    }
  };

  return (
    <div className={`alert alert-${variant}`} role="alert">
      <h2 className="alert-heading">{title}</h2>
      <p className="alert-message">{errorDetails.message}</p>
      {errorDetails.suggestionSolution && (
        <>
          <hr />
          <p className="mb-0">
            {errorDetails.suggestionSolution}
          </p>
        </>
      )}
      {showRetry && (
        <BootStrapButton
          variant={`outline-${variant}`}    
          className="mt-2"
          onClick={handleRetry}
        >
          {retryText}
        </BootStrapButton>
      )}
    </div>
  );
};

export default ErrorAlert;
