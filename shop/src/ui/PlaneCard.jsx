import { Link } from 'react-router-dom';
import PrimaryButton from './PrimaryButton';
import styles from './PlaneCard.module.css';

export default function PlaneCard({ plane }) {
  return (
    <li className={styles.card}>
      <div className={styles.cover}>
        <span className={styles.type}>{plane.type}</span>
      </div>
      <h3 className={styles.title}>{plane.name}</h3>
      <p className={styles.maker}>{plane.maker}</p>
      <dl className={styles.facts}>
        <div>
          <dt>Passengers</dt>
          <dd>{plane.passengers}</dd>
        </div>
        <div>
          <dt>Fuel tank</dt>
          <dd>{plane.fuelCapacity} L</dd>
        </div>
      </dl>
      <div className={styles.bottom}>
        <strong className={styles.price}>$ {plane.price}M</strong>
        <PrimaryButton as={Link} to={`/catalog/${plane.id}`} kind="hollow">
          View more
        </PrimaryButton>
      </div>
    </li>
  );
}
