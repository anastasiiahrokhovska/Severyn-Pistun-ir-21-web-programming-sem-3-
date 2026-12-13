import FilterBar from '../ui/FilterBar';
import PlaneCard from '../ui/PlaneCard';
import { planes } from '../planes';
import styles from './CatalogPage.module.css';

export default function CatalogPage() {
  return (
    <>
      <h1 className={styles.heading}>Aircraft catalog</h1>
      <FilterBar />
      <ul className={styles.grid}>
        {planes.map((plane) => (
          <PlaneCard key={plane.id} plane={plane} />
        ))}
      </ul>
    </>
  );
}
