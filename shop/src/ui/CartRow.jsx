import { useDispatch } from 'react-redux';
import { removePlane, setShares } from '../store/actions';
import styles from './CartRow.module.css';

export default function CartRow({ line }) {
  const dispatch = useDispatch();
  const { plane, shares, handover } = line;
  const cost = (plane.price * shares) / 10;

  return (
    <tr className={styles.row}>
      <td>
        <strong>{plane.name}</strong>
        <small>{plane.maker} · {handover === 'empty' ? 'aircraft only' : 'with crew'}</small>
      </td>
      <td>
        <div className={styles.stepper}>
          <button type="button" onClick={() => dispatch(setShares(plane.id, shares - 1))} disabled={shares === 1}>
            -
          </button>
          <span>{shares * 10}%</span>
          <button type="button" onClick={() => dispatch(setShares(plane.id, shares + 1))} disabled={shares === 10}>
            +
          </button>
        </div>
      </td>
      <td className={styles.cost}>$ {cost}M</td>
      <td>
        <button className={styles.remove} type="button" onClick={() => dispatch(removePlane(plane.id))}>
          Remove
        </button>
      </td>
    </tr>
  );
}
