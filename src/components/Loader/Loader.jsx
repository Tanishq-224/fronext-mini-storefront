
import styles from "./Loader.module.css";

function Loader() {
  return (
    <div className={styles.wrapper} role="status" aria-live="polite">
      <span className={styles.spinner} />
      <p>Loading products...</p>
    </div>
  );
}

export default Loader;
