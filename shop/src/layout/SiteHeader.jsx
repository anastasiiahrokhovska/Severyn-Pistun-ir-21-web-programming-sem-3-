import { Link } from 'react-router-dom';
import MainNav from './MainNav';
import styles from './SiteHeader.module.css';

export default function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link className={styles.logo} to="/">
          Aero<span>Market</span>
        </Link>
        <MainNav />
      </div>
    </header>
  );
}
