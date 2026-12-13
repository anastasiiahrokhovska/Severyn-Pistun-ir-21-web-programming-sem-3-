import { useState } from 'react';
import Banner from '../ui/Banner';
import FeatureCard from '../ui/FeatureCard';
import PrimaryButton from '../ui/PrimaryButton';
import styles from './HomePage.module.css';

const features = [
  { number: '01', heading: 'Verified aircraft', text: 'Every plane is inspected by an engineer: documents, airframe and engines.' },
  { number: '02', heading: 'Honest numbers', text: 'Seats and fuel tank volume are taken from the certificate, not from the advert.' },
  { number: '03', heading: 'Safe deal', text: 'The payment is kept by the bank until the plane is registered to you.' },
];

const extraFeatures = [
  { number: '04', heading: 'Free inspection', text: 'See any plane in the hangar with our engineer before you decide.' },
  { number: '05', heading: 'Crew included', text: 'An experienced crew can continue to fly with the new owner.' },
  { number: '06', heading: 'First-year support', text: 'Maintenance planning and paperwork support for twelve months.' },
];

export default function HomePage() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? features.concat(extraFeatures) : features;

  return (
    <>
      <Banner />
      <section className={styles.features}>
        {visible.map((feature) => (
          <FeatureCard key={feature.number} number={feature.number} heading={feature.heading}>
            {feature.text}
          </FeatureCard>
        ))}
      </section>
      <div className={styles.more}>
        {!showAll && <PrimaryButton onClick={() => setShowAll(true)}>View more</PrimaryButton>}
      </div>
    </>
  );
}
