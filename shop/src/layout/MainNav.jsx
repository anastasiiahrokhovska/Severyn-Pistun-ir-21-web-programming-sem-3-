import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import styles from './MainNav.module.css';

const pages = [
  { label: 'Home', path: '/' },
  { label: 'Catalog', path: '/catalog' },
  { label: 'Cart', path: '/cart' },
];

export default function MainNav() {
  const inCart = useSelector((state) => Object.keys(state.cart).length);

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
              {page.path === '/cart' && inCart > 0 && <sup className={styles.counter}>{inCart}</sup>}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
