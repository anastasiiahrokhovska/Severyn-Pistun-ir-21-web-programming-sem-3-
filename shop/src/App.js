import SiteHeader from './layout/SiteHeader';
import SiteFooter from './layout/SiteFooter';
import HomePage from './pages/HomePage';

export default function App() {
  return (
    <>
      <SiteHeader />
      <main>
        <HomePage />
      </main>
      <SiteFooter />
    </>
  );
}
