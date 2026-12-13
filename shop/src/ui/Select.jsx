import styles from './Select.module.css';

export default function Select({ caption, choices, ...rest }) {
  return (
    <label className={styles.wrap}>
      <span className={styles.caption}>{caption}</span>
      <select className={styles.select} {...rest}>
        {choices.map(([value, text]) => (
          <option key={value} value={value}>
            {text}
          </option>
        ))}
      </select>
    </label>
  );
}
