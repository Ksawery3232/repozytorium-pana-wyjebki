import { Link, NavLink } from 'react-router-dom';
import { ArrowUpRight, Instagram, Menu, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext.jsx';

const navClass = ({ isActive }) => `text-[13px] font-semibold transition-colors hover:text-black ${isActive ? 'text-black' : 'text-neutral-500'}`;

export function Header() {
  const { count } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [['Sklep', '/sklep'], ['O nas', '/o-nas'], ['Kontakt', '/kontakt']];
  return <>
    <div className="bg-ink text-white py-2 text-center text-[10px] sm:text-[11px] tracking-wide">
      Darmowa dostawa od 399 zł <span className="mx-2 text-lime">✳</span> 30 dni na zwrot
    </div>
    <header className="sticky top-0 z-40 border-b border-black/5 bg-paper/95 backdrop-blur-md">
      <div className="container-shell flex h-[76px] items-center justify-between">
        <button className="md:hidden" onClick={() => setMenuOpen(true)} aria-label="Otwórz menu"><Menu size={22} /></button>
        <Link to="/" className="font-display text-[28px] font-extrabold tracking-[-.09em]">KROK<span className="text-[#a5c936]">.</span></Link>
        <nav className="hidden items-center gap-9 md:flex">
          {links.map(([label, path]) => <NavLink key={path} to={path} className={navClass}>{label}</NavLink>)}
        </nav>
        <div className="flex items-center gap-5">
          <span className="hidden text-[11px] font-medium text-neutral-400 sm:inline">PL / PLN</span>
          <Link to="/koszyk" className="relative flex items-center gap-2 text-[13px] font-semibold" aria-label={`Koszyk, ${count} produktów`}>
            <ShoppingBag size={19} strokeWidth={1.7} /> <span className="hidden sm:inline">Koszyk</span>
            <span className="flex h-[19px] min-w-[19px] items-center justify-center rounded-full bg-lime px-1 text-[10px] font-bold">{count}</span>
          </Link>
        </div>
      </div>
    </header>
    {menuOpen && <div className="fixed inset-0 z-50 bg-ink/40 md:hidden" onClick={() => setMenuOpen(false)}>
      <div className="h-full w-[min(340px,85vw)] bg-paper p-6" onClick={(event) => event.stopPropagation()}>
        <div className="mb-12 flex items-center justify-between"><Link to="/" onClick={() => setMenuOpen(false)} className="font-display text-3xl font-extrabold tracking-[-.09em]">KROK<span className="text-[#a5c936]">.</span></Link><button onClick={() => setMenuOpen(false)} aria-label="Zamknij menu"><X /></button></div>
        <nav className="flex flex-col gap-7">{links.map(([label, path]) => <NavLink key={path} to={path} onClick={() => setMenuOpen(false)} className="font-display text-2xl font-bold">{label}</NavLink>)}<NavLink to="/koszyk" onClick={() => setMenuOpen(false)} className="font-display text-2xl font-bold">Koszyk ({count})</NavLink></nav>
      </div>
    </div>}
  </>;
}

export function Footer() {
  return <footer className="bg-ink text-white">
    <div className="container-shell grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:gap-8">
      <div>
        <Link to="/" className="font-display text-4xl font-extrabold tracking-[-.09em]">KROK<span className="text-lime">.</span></Link>
        <p className="mt-5 max-w-[250px] text-sm leading-6 text-white/55">Wygoda, która dotrzymuje Ci kroku. Znajdź parę na swoje tempo.</p>
        <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 text-xs font-semibold text-white/75 hover:text-lime"><Instagram size={15} /> Instagram <ArrowUpRight size={13} /></a>
      </div>
      <div><p className="eyebrow mb-5 text-white/35">Odkrywaj</p><div className="flex flex-col gap-3 text-sm text-white/70"><Link to="/sklep" className="hover:text-lime">Wszystkie buty</Link><Link to="/sklep?category=Sport" className="hover:text-lime">Sport</Link><Link to="/sklep?category=Outdoor" className="hover:text-lime">Outdoor</Link></div></div>
      <div><p className="eyebrow mb-5 text-white/35">KROK</p><div className="flex flex-col gap-3 text-sm text-white/70"><Link to="/o-nas" className="hover:text-lime">Nasza historia</Link><Link to="/kontakt" className="hover:text-lime">Kontakt</Link><Link to="/kontakt" className="hover:text-lime">Pomoc i FAQ</Link></div></div>
      <div><p className="eyebrow mb-5 text-white/35">Masz pytanie?</p><p className="text-sm leading-6 text-white/70">Napisz do nas, a wrócimy z odpowiedzią.</p><Link to="/kontakt" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-lime">Skontaktuj się <ArrowUpRight size={15} /></Link></div>
    </div>
    <div className="border-t border-white/10"><div className="container-shell flex flex-col justify-between gap-3 py-5 text-[11px] text-white/35 sm:flex-row"><span>© {new Date().getFullYear()} KROK. Wszystkie prawa zastrzeżone.</span><span>Projekt demonstracyjny · Regulamin · Polityka prywatności</span></div></div>
  </footer>;
}

export function PageShell({ children }) {
  return <><Header /><main>{children}</main><Footer /></>;
}
