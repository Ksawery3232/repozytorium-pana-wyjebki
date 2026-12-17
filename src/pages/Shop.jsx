import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import { categories, products } from '../data.js';

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const initialCategory = categories.includes(params.get('category')) ? params.get('category') : 'Wszystkie';
  const [category, setCategory] = useState(initialCategory);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('recommended');
  const [maxPrice, setMaxPrice] = useState('all');
  const [mobileFilters, setMobileFilters] = useState(false);

  const filtered = useMemo(() => {
   
    const result = products.filter((p) =>
     
      (category === 'Wszystkie' || p.category === category) &&
      
      `${p.name} ${p.category} ${p.color}`.toLowerCase().includes(search.toLowerCase()) &&
     
      (maxPrice === 'all' || p.price <= Number(maxPrice)),
    
    );
    
    if (sort === 'price-asc') result.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') result.sort((a, b) => b.price - a.price);
    if (sort === 'name') result.sort((a, b) => a.name.localeCompare(b.name, 'pl'));
   
    return result;
  }, [category, search, sort, maxPrice]);

  const changeCategory = (next) => {
    
    setCategory(next);
   
    if (next === 'Wszystkie') params.delete('category');
   
    else params.set('category', next);
   
    setParams(params, { replace: true });
 
  };

  return <section className="container-shell pb-24 pt-12 md:pt-16">
            
            <div className="mb-12 border-b border-black/10 pb-9 md:mb-14">
            
            <p className="eyebrow mb-4 text-muted">Kolekcja KROK / 2026</p>
           
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              
              <h1 className="display-title text-6xl font-extrabold md:text-8xl">Wybierz swój<br/>
               
               <span className="text-[#a5c936]">krok.</span>
               
              </h1>
               
               <p className="max-w-[280px] text-sm leading-6 text-muted">Modele na co dzień, na trening i na drogę poza miasto. Znajdź parę dla siebie.</p></div></div>
            
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
              
              <aside 
                className=
                {`${mobileFilters ? 'block' : 'hidden'} 
                fixed inset-x-0
                 bottom-0 z-40 
                 max-h-[85vh]
                  overflow-y-auto 
                  rounded-t-2xl
                   bg-paper
                    p-6 shadow-2xl
                     lg:sticky 
                     lg:top-28 
                     lg:block
                      lg:max-h-none 
                      lg:w-[200px]
                       lg:shrink-0 
                       lg:rounded-none
                        lg:bg-transparent
                         lg:p-0 
                         lg:shadow-none`}>
                
                <div className="mb-5 flex items-center justify-between lg:hidden">
                  
                  <span className="font-display text-xl font-bold">Filtry</span>
                  
                  <button onClick={() => setMobileFilters(false)} aria-label="Zamknij filtry"><X/></button>
                  
                </div>
                
                <p className="eyebrow mb-4">Kategorie</p>
                <div className="flex flex-col items-start gap-3">
                  
                  {categories.map((item) => 
                  
                  <button key={item} 
                    
                    onClick={() => changeCategory(item)} className={`text-sm transition-colors ${category === item ? 'font-bold text-ink' : 'text-muted hover:text-ink'}`}>
                    
                    {item}{category === item && <span className="ml-2 text-[#98b72e]">↗</span>}
                 
                  </button>)}
                
                </div>
                
                <div className="my-7 border-t border-black/10"/>
                
                <p className="eyebrow mb-4">Cena</p>
                
                <div className="flex flex-col gap-3 text-sm">
                  
                  {[['all', 'Wszystkie ceny'], ['400', 'Do 400 zł'], ['500', 'Do 500 zł']].map(([value, label]) => 
                 
                  <label key={value} className="flex cursor-pointer items-center gap-2 text-muted">
                    
                    <input type="radio" name="price" checked={maxPrice === value} onChange={() => setMaxPrice(value)} className="accent-[#a4c33a]"/>  {label}
                    
                  </label>)}
                
                </div>
                
                <button 
                  onClick={() => { setMaxPrice('all'); changeCategory('Wszystkie'); setSearch(''); }} 
                  className="mt-7 text-xs font-bold underline underline-offset-4">
                  
                  Wyczyść filtry
                
                </button>
                
                <button 
                  onClick={() => setMobileFilters(false)} 
                
                  className="btn-primary mt-7 w-full lg:hidden">
                  Pokaż {filtered.length} produktów
                
                </button>
              
              </aside>
              
              {mobileFilters && <button aria-label="Zamknij filtry" onClick={() => setMobileFilters(false)}
               className="fixed inset-0 z-30 bg-black/40 lg:hidden"/>}
              
              <div className="min-w-0 flex-1">
                
                <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-black/10 pb-4">
                  
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => setMobileFilters(true)}
                     
                      className="flex items-center gap-2 rounded-full border border-black/15 px-4 py-2 text-xs font-bold lg:hidden">
                      
                      <SlidersHorizontal size={14}/>
                       
                       Filtry
                    
                    </button>
                       
                       <span className="text-xs text-muted">{filtered.length} produktów</span>
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-3">
                    
                    <label className="relative">
                      <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"/>
                      <input value={search} onChange={(e) => setSearch(e.target.value)} 
                      placeholder="Szukaj..." 
                      className="w-[145px] 
                      rounded-full
                       border border-black/15 
                       bg-transparent py-2 pl-9 pr-3 
                       text-xs 
                       outline-none 
                       focus:border-black 
                       sm:w-[190px]"/>
                    </label>
                    
                    <select value={sort} onChange={(e) => setSort(e.target.value)} 
                      className="rounded-full
                      border border-black/15
                      bg-transparent px-3 py-2
                      text-xs
                      outline-none">
                          
                          <option value="recommended">Sortuj: polecane</option>
                          <option value="price-asc">Cena: rosnąco</option>
                          <option value="price-desc">Cena: malejąco</option>
                          <option value="name">Nazwa: A–Z</option>
                    
                    </select>
                  
                  </div>
                
                </div>
                
                {filtered.length ? 
                <div className="grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 md:gap-x-6 md:gap-y-12">
                  {filtered.map((product, index) => 
                 
                 <ProductCard 
                
                  key={product.id}
                  
                  product={product} 
                  
                  index={index}/>)}
                
                </div> : 
                
                <div className="rounded-lg bg-[#eeede7] px-5 py-20 text-center">
                  
                  <p className="font-display text-2xl font-bold">
                    Nie znaleźliśmy takiego modelu.</p>
                  
                  <p className="mt-2 text-sm text-muted">
                    Zmień kryteria wyszukiwania lub wyczyść filtry.
                  </p>
                    
                    <button onClick={() => { setSearch(''); setMaxPrice('all'); changeCategory('Wszystkie'); }}
                     className="btn-primary mt-6">Pokaż wszystkie
                    </button>
                
                </div>}
              
              </div>
           
            </div>
  </section>;
}
