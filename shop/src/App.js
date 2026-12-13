import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import SiteHeader from './layout/SiteHeader';
import SiteFooter from './layout/SiteFooter';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import ItemPage from './pages/ItemPage';
import NotReadyPage from './pages/NotReadyPage';
import { planes as initialPlanes } from './planes';

export default function App() {
  // the list of planes is kept in the state of the root component and passed down with props
  const [planes] = useState(initialPlanes);

  return (
    <>
      <SiteHeader />
      <main>
        <Routes>
          <Route index element={<HomePage />} />
          <Route path="catalog" element={<CatalogPage planes={planes} />} />
          <Route path="catalog/:planeId" element={<ItemPage planes={planes} />} />
          <Route path="cart" element={<NotReadyPage name="Cart" />} />
          <Route path="*" element={<NotReadyPage name="This" />} />
        </Routes>
      </main>
      <SiteFooter />
    </>
  );
}
