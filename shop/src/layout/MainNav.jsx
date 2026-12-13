import styles from './MainNav.module.css';

const pages = [
  { label: 'Home', path: '/', current: true },
  { label: 'Catalog', path: '/catalog' },
  { label: 'Cart', path: '/cart' },
];

export default function MainNav() {
  return (
    <nav>
      <ul className={styles.list}>
        {pages.map((page) => (
          <li key={page.path}>
            <a className={page.current ? styles.current : styles.link} href={page.path}>
              {page.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
