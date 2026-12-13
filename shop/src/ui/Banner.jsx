import jet from '../img/jet.svg';
import styles from './Banner.module.css';

export default function Banner() {
  return (
    <section className={styles.banner}>
      <img className={styles.picture} src={jet} alt="Passenger jet in the sky" />
      <div>
        <h1 className={styles.heading}>Aircraft for sale</h1>
        <p className={styles.text}>
          AeroMarket is a catalog of passenger, regional and light aircraft. Compare the number of
          seats and the fuel tank volume, then buy a whole plane or a share of it.
        </p>
      </div>
    </section>
  );
}
