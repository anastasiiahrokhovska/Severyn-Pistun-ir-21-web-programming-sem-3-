import { useEffect, useState } from 'react';
import FilterBar from '../ui/FilterBar';
import PlaneCard from '../ui/PlaneCard';
import Spinner from '../ui/Spinner';
import planeService from '../services/planeService';
import styles from './CatalogPage.module.css';

const noFilters = { type: '', passengers: '', price: '' };

export default function CatalogPage() {
  const [draft, setDraft] = useState(noFilters); // what is chosen in the selects
  const [applied, setApplied] = useState(noFilters); // what was confirmed with "Apply"
  const [search, setSearch] = useState('');
  const [planes, setPlanes] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | ready | failed

  // a new GET request is sent on the first render and after every "Apply"
  useEffect(() => {
    let ignore = false;
    setStatus('loading');

    planeService
      .findAll(applied)
      .then((list) => {
        if (!ignore) {
          setPlanes(list);
          setStatus('ready');
        }
      })
      .catch(() => !ignore && setStatus('failed'));

    return () => {
      ignore = true;
    };
  }, [applied]);

  // search by text is left on the client side
  const text = search.trim().toLowerCase();
  const shown = planes.filter((plane) => `${plane.name} ${plane.maker}`.toLowerCase().includes(text));

  return (
    <>
      <h1 className={styles.heading}>Aircraft catalog</h1>
      <FilterBar
        draft={draft}
        onDraftChange={setDraft}
        onApply={() => setApplied({ ...draft })}
        search={search}
        onSearch={setSearch}
      />
      {status === 'loading' && <Spinner />}
      {status === 'failed' && <p className={styles.message}>The server does not answer. Start the API and reload the page.</p>}
      {status === 'ready' && shown.length === 0 && (
        <p className={styles.message}>There are no planes with such parameters.</p>
      )}
      {status === 'ready' && (
        <ul className={styles.grid}>
          {shown.map((plane) => (
            <PlaneCard key={plane.id} plane={plane} />
          ))}
        </ul>
      )}
    </>
  );
}
