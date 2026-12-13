import Banner from '../ui/Banner';
import FeatureCard from '../ui/FeatureCard';
import PrimaryButton from '../ui/PrimaryButton';
import styles from './HomePage.module.css';

const features = [
  { number: '01', heading: 'Verified aircraft', text: 'Every plane is inspected by an engineer: documents, airframe and engines.' },
  { number: '02', heading: 'Honest numbers', text: 'Seats and fuel tank volume are taken from the certificate, not from the advert.' },
  { number: '03', heading: 'Safe deal', text: 'The payment is kept by the bank until the plane is registered to you.' },
];

export default function HomePage() {
  return (
    <>
      <Banner />
      <section className={styles.features}>
        {features.map((feature) => (
          <FeatureCard key={feature.number} number={feature.number} heading={feature.heading}>
            {feature.text}
          </FeatureCard>
        ))}
      </section>
      <div className={styles.more}>
        <PrimaryButton>View more</PrimaryButton>
      </div>
    </>
  );
}
