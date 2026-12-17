import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Heart, Minus, Plus, Truck } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { products, formatPrice } from '../data.js';
import { useCart } from '../context/CartContext.jsx';
import ProductCard from '../components/ProductCard.jsx';

export default function Product() {
  const { slug } = useParams();
  const product = products.find((item) => item.slug === slug);
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [size, setSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) return <div className="container-shell py-28 text-center"><h1 className="font-display text-3xl font-bold">Nie znaleziono produktu</h1><Link to="/sklep" className="btn-primary mt-6">Wróć do sklepu</Link></div>;

  const handleAdd = () => {
    if (!size) return;
    addItem(product, Number(size), quantity);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  };
  const related = products.filter((item) => item.id !== product.id && item.category === product.category).slice(0, 3);

  return <div className="container-shell pb-24 pt-8 md:pt-12">
    <Link to="/sklep" className="mb-7 inline-flex items-center gap-2 text-xs font-semibold text-muted hover:text-ink"><ArrowLeft size={14}/> Wróć do sklepu</Link>
    <div className="grid gap-8 md:grid-cols-[1.05fr_.95fr] md:gap-16">
      <div className="overflow-hidden rounded-[6px] bg-[#ecebe5]"><img src={product.image} alt={product.name} className="h-full max-h-[720px] min-h-[420px] w-full object-cover"/></div>
      <div className="py-2 md:py-7">
        <p className="eyebrow mb-4 text-muted">{product.category} / KROK collection</p>
        <div className="flex items-start justify-between gap-4"><h1 className="display-title text-5xl font-extrabold md:text-6xl">{product.name}<span className="text-[#a5c936]">.</span></h1><button aria-label="Dodaj do ulubionych" className="mt-2 rounded-full border border-black/10 p-3 text-muted hover:text-ink"><Heart size={19}/></button></div>
        <p className="mt-5 text-xl font-bold">{formatPrice(product.price)} {product.oldPrice && <span className="ml-2 text-sm font-medium text-muted line-through">{formatPrice(product.oldPrice)}</span>}</p>
        <p className="mt-6 max-w-[470px] text-sm leading-7 text-muted">{product.description}</p>
        <div className="mt-8 border-t border-black/10 pt-6"><div className="mb-4 flex items-center justify-between"><span className="eyebrow">Wybierz rozmiar (EU)</span><span className="text-[11px] text-muted">Kolor: {product.color}</span></div><div className="grid grid-cols-5 gap-2">{product.sizes.map((item) => <button key={item} onClick={() => setSize(String(item))} className={`h-12 rounded-md border text-sm font-semibold transition-colors ${size === String(item) ? 'border-ink bg-ink text-white' : 'border-black/15 hover:border-ink'}`}>{item}</button>)}</div>{!size && <p className="mt-3 text-[11px] text-muted">Wybierz rozmiar, aby dodać produkt do koszyka.</p>}</div>
        <div className="mt-7 flex gap-3"><div className="flex h-12 items-center rounded-full border border-black/15"><button onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="px-3" aria-label="Zmniejsz ilość"><Minus size={14}/></button><span className="min-w-5 text-center text-sm font-bold">{quantity}</span><button onClick={() => setQuantity((q) => Math.min(10, q + 1))} className="px-3" aria-label="Zwiększ ilość"><Plus size={14}/></button></div><button onClick={handleAdd} disabled={!size} className="btn-primary flex-1 disabled:cursor-not-allowed disabled:opacity-40">{added ? <><Check size={16}/> Dodano do koszyka</> : 'Dodaj do koszyka'} <ArrowRight size={16}/></button></div>
        <div className="mt-8 space-y-3 border-t border-black/10 pt-6"><div className="flex items-center gap-3 text-xs"><Truck size={16}/><span>Darmowa dostawa od 399 zł</span></div><div className="flex items-center gap-3 text-xs"><Check size={16}/><span>30 dni na zwrot</span></div></div>
        <div className="mt-9"><p className="eyebrow mb-4">Szczegóły produktu</p><ul className="space-y-2">{product.details.map((detail) => <li key={detail} className="flex items-start gap-2 text-xs leading-5 text-muted"><span className="mt-1 text-[#a2c238]">•</span>{detail}</li>)}</ul></div>
      </div>
    </div>
    {related.length > 0 && <section className="mt-24"><div className="mb-8 flex items-end justify-between"><div><p className="eyebrow mb-3 text-muted">Dobrze się uzupełniają</p><h2 className="display-title text-4xl font-extrabold">Może Ci się spodobać</h2></div></div><div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">{related.map((item, index) => <ProductCard key={item.id} product={item} index={index}/>)}</div></section>}
  </div>;
}
