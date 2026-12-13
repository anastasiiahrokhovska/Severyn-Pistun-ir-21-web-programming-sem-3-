import styles from './SiteFooter.module.css';

const networks = ['facebook', 'twitter', 'linkedin', 'google'];

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.row}>
        <div className={styles.brand}>
          <h4>Branding stuff</h4>
          <p>AeroMarket helps airlines and private owners to sell and buy aircraft.</p>
        </div>
        <p className={styles.logo}>
          Aero<span>Market</span>
        </p>
        <ul className={styles.networks}>
          {networks.map((network) => (
            <li key={network} title={network}>
              {network[0].toUpperCase()}
            </li>
          ))}
        </ul>
      </div>
      <p className={styles.copyright}>2026 IoT &copy; Copyright all rights reserved</p>
    </footer>
  );
}
