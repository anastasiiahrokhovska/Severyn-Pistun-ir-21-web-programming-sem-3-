import styles from './PrimaryButton.module.css';

// "as" lets the same styles be used for a <button> and for a router <Link>
export default function PrimaryButton({ kind = 'solid', as: Tag = 'button', children, ...rest }) {
  const extra = Tag === 'button' ? { type: 'button' } : {};

  return (
    <Tag className={`${styles.button} ${styles[kind]}`} {...extra} {...rest}>
      {children}
    </Tag>
  );
}
