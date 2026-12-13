import Select from './Select';
import PrimaryButton from './PrimaryButton';
import styles from './FilterBar.module.css';

const typeChoices = [['', 'Any type'], ['Airliner', 'Airliner'], ['Regional', 'Regional'], ['Business', 'Business'], ['Light', 'Light']];
const seatChoices = [['', 'Any size'], ['50', '50 and more'], ['100', '100 and more'], ['200', '200 and more']];
const priceChoices = [['', 'Any price'], ['10', 'up to $ 10M'], ['50', 'up to $ 50M'], ['200', 'up to $ 200M']];

// Controlled component: the values live in the page, FilterBar only reports changes
export default function FilterBar({ draft, onDraftChange, onApply, search, onSearch }) {
  const change = (event) => onDraftChange({ ...draft, [event.target.name]: event.target.value });

  return (
    <div className={styles.bar}>
      <Select caption="Aircraft type" name="type" choices={typeChoices} value={draft.type} onChange={change} />
      <Select caption="Passengers" name="passengers" choices={seatChoices} value={draft.passengers} onChange={change} />
      <Select caption="Price" name="price" choices={priceChoices} value={draft.price} onChange={change} />
      <label className={styles.search}>
        <span>Search</span>
        <input
          type="text"
          name="search"
          placeholder="Name or manufacturer"
          value={search}
          onChange={(event) => onSearch(event.target.value)}
        />
      </label>
      <PrimaryButton onClick={onApply}>Apply</PrimaryButton>
    </div>
  );
}
