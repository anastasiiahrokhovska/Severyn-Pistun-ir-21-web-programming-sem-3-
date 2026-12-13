import styles from './Spinner.module.css';

export default function Spinner({ label = 'Loading planes...' }) {
  return (
    <div className={styles.box} role="status">
      <div className={styles.dots}>
        <span />
        <span />
        <span />
      </div>
      <p>{label}</p>
    </div>
  );
}
