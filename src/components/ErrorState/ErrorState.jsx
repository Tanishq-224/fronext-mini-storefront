import PropTypes from "prop-types";
import { FiAlertCircle, FiRefreshCw } from "react-icons/fi";
import styles from "./ErrorState.module.css";

function ErrorState({ message = "Something went wrong.", onRetry }) {
  return (
    <div className={styles.container} role="alert">
      <FiAlertCircle className={styles.icon} />

      <h2>Oops! Something went wrong</h2>

      <p>{message}</p>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className={styles.retryButton}
        >
          <FiRefreshCw />
          <span>Try Again</span>
        </button>
      )}
    </div>
  );
}

ErrorState.propTypes = {
  message: PropTypes.string,
  onRetry: PropTypes.func,
};

export default ErrorState;