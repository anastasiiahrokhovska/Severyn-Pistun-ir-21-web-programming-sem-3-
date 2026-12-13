import { useState } from 'react';
import FilterBar from '../ui/FilterBar';
import PlaneCard from '../ui/PlaneCard';
import styles from './CatalogPage.module.css';

const noFilters = { type: '', passengers: '', price: '' };

function matches(plane, filters, search) {
  const text = `${plane.name} ${plane.maker}`.toLowerCase();
  return (
    (filters.type === '' || plane.type === filters.type) &&
    (filters.passengers === '' || plane.passengers >= Number(filters.passengers)) &&
    (filters.price === '' || plane.price <= Number(filters.price)) &&
    text.includes(search.trim().toLowerCase())
  );
}

export default function CatalogPage({ planes }) {
  const [draft, setDraft] = useState(noFilters); // what is chosen in the selects
  const [applied, setApplied] = useState(noFilters); // what was confirmed with "Apply"
  const [search, setSearch] = useState('');

  const shown = planes.filter((plane) => matches(plane, applied, search));

  return (
    <>
      <h1 className={styles.heading}>Aircraft catalog</h1>
      <FilterBar
        draft={draft}
        onDraftChange={setDraft}
        onApply={() => setApplied(draft)}
        search={search}
        onSearch={setSearch}
      />
      {shown.length === 0 && <p className={styles.message}>There are no planes with such parameters.</p>}
      <ul className={styles.grid}>
        {shown.map((plane) => (
          <PlaneCard key={plane.id} plane={plane} />
        ))}
      </ul>
    </>
  );
}
