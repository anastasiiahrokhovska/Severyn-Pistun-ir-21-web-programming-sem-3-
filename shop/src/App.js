import { Routes, Route } from 'react-router-dom';
import SiteHeader from './layout/SiteHeader';
import SiteFooter from './layout/SiteFooter';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import ItemPage from './pages/ItemPage';
import CartPage from './pages/CartPage';
import NotReadyPage from './pages/NotReadyPage';

export default function App() {
  return (
    <>
      <SiteHeader />
      <main>
        <Routes>
          <Route index element={<HomePage />} />
          <Route path="catalog" element={<CatalogPage />} />
          <Route path="catalog/:planeId" element={<ItemPage />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="*" element={<NotReadyPage name="This" />} />
        </Routes>
      </main>
      <SiteFooter />
    </>
  );
}
