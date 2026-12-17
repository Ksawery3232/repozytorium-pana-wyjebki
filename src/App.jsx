import { Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { PageShell } from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Shop from './pages/Shop.jsx';
import Product from './pages/Product.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Cart from './pages/Cart.jsx';
import { Checkout, OrderConfirmation } from './pages/Checkout.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'auto'
    });
  }, [pathname]);

  return null;
}

function NotFound() {
  return <div className="container-shell py-32 text-center"><p className="eyebrow text-muted">404 / Nie ma takiej strony</p><h1 className="display-title mt-4 text-6xl font-extrabold">Zgubiliśmy<br/>ten krok.</h1><a href="/" className="btn-primary mt-8">Wróć na stronę główną</a></div>;
}

export default function App() {
  return <PageShell><ScrollToTop/><Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/sklep" element={<Shop/>}/>
    <Route path="/produkt/:slug" element={<Product/>}/>
    <Route path="/o-nas" element={<About/>}/>
    <Route path="/kontakt" element={<Contact/>}/>
    <Route path="/koszyk" element={<Cart/>}/>
    <Route path="/zamowienie" element={<Checkout/>}/>
    <Route path="/zamowienie/potwierdzenie/:id" element={<OrderConfirmation/>}/>
    <Route path="*" element={<NotFound/>}/>
  </Routes></PageShell>;
}
