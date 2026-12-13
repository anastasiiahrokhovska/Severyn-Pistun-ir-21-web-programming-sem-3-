import styles from './FeatureCard.module.css';

export default function FeatureCard({ number, heading, children }) {
  return (
    <article className={styles.card}>
      <span className={styles.number}>{number}</span>
      <h3 className={styles.heading}>{heading}</h3>
      <p className={styles.text}>{children}</p>
    </article>
  );
}
