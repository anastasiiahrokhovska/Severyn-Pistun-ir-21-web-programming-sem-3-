import { NavLink } from 'react-router-dom';
import styles from './MainNav.module.css';

const pages = [
  { label: 'Home', path: '/' },
  { label: 'Catalog', path: '/catalog' },
  { label: 'Cart', path: '/cart' },
];

export default function MainNav() {
  return (
    <nav>
      <ul className={styles.list}>
        {pages.map((page) => (
          <li key={page.path}>
            <NavLink
              to={page.path}
              end={page.path === '/'}
              className={({ isActive }) => (isActive ? styles.current : styles.link)}
            >
              {page.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
