import styles from './PrimaryButton.module.css';

export default function PrimaryButton({ kind = 'solid', children, ...rest }) {
  return (
    <button className={`${styles.button} ${styles[kind]}`} type="button" {...rest}>
      {children}
    </button>
  );
}
