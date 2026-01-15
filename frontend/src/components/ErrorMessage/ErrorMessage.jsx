/**
 * Error Message Component
 * Reusable error display component
 */

import styles from './ErrorMessage.module.css';

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className={styles.container}>
      <div className={styles.icon}>⚠️</div>
      <p className={styles.message}>{message}</p>
      {onRetry && (
        <button className={styles.retryButton} onClick={onRetry}>
          Tentar Novamente
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
