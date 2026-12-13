import Select from './Select';
import PrimaryButton from './PrimaryButton';
import styles from './FilterBar.module.css';

const typeChoices = [['', 'Any type'], ['Airliner', 'Airliner'], ['Regional', 'Regional'], ['Business', 'Business'], ['Light', 'Light']];
const seatChoices = [['', 'Any size'], ['50', '50 and more'], ['100', '100 and more'], ['200', '200 and more']];
const priceChoices = [['', 'Any price'], ['10', 'up to $ 10M'], ['50', 'up to $ 50M'], ['200', 'up to $ 200M']];

export default function FilterBar() {
  return (
    <div className={styles.bar}>
      <Select caption="Aircraft type" name="type" choices={typeChoices} />
      <Select caption="Passengers" name="passengers" choices={seatChoices} />
      <Select caption="Price" name="price" choices={priceChoices} />
      <label className={styles.search}>
        <span>Search</span>
        <input type="text" name="search" placeholder="Name or manufacturer" />
      </label>
      <PrimaryButton>Apply</PrimaryButton>
    </div>
  );
}
