import MainNav from './MainNav';
import styles from './SiteHeader.module.css';

export default function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a className={styles.logo} href="/">
          Aero<span>Market</span>
        </a>
        <MainNav />
      </div>
    </header>
  );
}
