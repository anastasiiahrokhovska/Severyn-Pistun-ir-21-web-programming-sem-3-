import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import PrimaryButton from '../ui/PrimaryButton';
import Select from '../ui/Select';
import Spinner from '../ui/Spinner';
import planeService from '../services/planeService';
import { addPlane } from '../store/actions';
import styles from './ItemPage.module.css';

const handoverChoices = [['with-crew', 'With crew'], ['empty', 'Aircraft only']];

export default function ItemPage() {
  const { planeId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [shares, setShares] = useState(10);
  const [handover, setHandover] = useState('with-crew');

  const [plane, setPlane] = useState(undefined); // undefined - still loading, null - not found

  // the plane is requested from the API by id from the URL
  useEffect(() => {
    setPlane(undefined);
    planeService.findOne(planeId).then(setPlane).catch(() => setPlane(null));
  }, [planeId]);

  if (plane === undefined) {
    return <Spinner label="Loading the plane..." />;
  }

  if (!plane) {
    return (
      <div className={styles.missing}>
        <h1>There is no such plane</h1>
        <PrimaryButton as={Link} to="/catalog" kind="hollow">Go back</PrimaryButton>
      </div>
    );
  }

  const total = (plane.price * shares) / 10; // price is in $M, one share = 10%

  // redux flow: dispatch(action) -> reducer -> new state of the store
  const putIntoCart = () => {
    dispatch(addPlane(plane, shares, handover));
    navigate('/cart');
  };

  return (
    <article className={styles.item}>
      <div className={styles.top}>
        <div className={styles.cover} />
        <div>
          <p className={styles.tags}>
            <span>{plane.type}</span>
            <span>{plane.passengers} seats</span>
          </p>
          <h1 className={styles.title}>{plane.name}</h1>
          <p className={styles.about}>{plane.about}</p>
          <dl className={styles.facts}>
            <dt>Manufacturer</dt>
            <dd>{plane.maker}</dd>
            <dt>Number of passengers</dt>
            <dd>{plane.passengers}</dd>
            <dt>Fuel tank volume</dt>
            <dd>{plane.fuelCapacity} L</dd>
          </dl>
          <div className={styles.controls}>
            <label className={styles.counter}>
              <span>Shares to buy (10% each)</span>
              <input
                type="number"
                min="1"
                max="10"
                value={shares}
                onChange={(event) => setShares(Math.min(10, Math.max(1, Number(event.target.value))))}
              />
            </label>
            <Select
              caption="Handover"
              choices={handoverChoices}
              value={handover}
              onChange={(event) => setHandover(event.target.value)}
            />
          </div>
        </div>
      </div>
      <div className={styles.bottom}>
        <p className={styles.price}>Price: <strong>$ {total}M</strong></p>
        <div className={styles.buttons}>
          <PrimaryButton as={Link} to="/catalog" kind="hollow">Go back</PrimaryButton>
          <PrimaryButton onClick={putIntoCart}>Add to cart</PrimaryButton>
        </div>
      </div>
    </article>
  );
}
