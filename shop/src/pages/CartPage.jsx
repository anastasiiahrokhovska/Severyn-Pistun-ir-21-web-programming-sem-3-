import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import CartRow from '../ui/CartRow';
import PrimaryButton from '../ui/PrimaryButton';
import styles from './CartPage.module.css';

export default function CartPage() {
  // everything that is shown here comes from the redux store
  const lines = useSelector((state) => Object.values(state.cart));
  const total = lines.reduce((sum, line) => sum + line.plane.price * line.shares, 0) / 10;

  return (
    <>
      <h1 className={styles.heading}>Shopping cart</h1>
      {lines.length === 0 ? (
        <p className={styles.empty}>The cart is empty. Open the catalog and add a plane.</p>
      ) : (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Plane</th>
              <th>Share</th>
              <th>Cost</th>
              <th aria-label="Actions" />
            </tr>
          </thead>
          <tbody>
            {lines.map((line) => (
              <CartRow key={line.plane.id} line={line} />
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan="2">Total amount</td>
              <td colSpan="2">$ {total}M</td>
            </tr>
          </tfoot>
        </table>
      )}
      <div className={styles.buttons}>
        <PrimaryButton as={Link} to="/catalog" kind="hollow">Back to Catalog</PrimaryButton>
        <PrimaryButton disabled={lines.length === 0}>Continue</PrimaryButton>
      </div>
    </>
  );
}
