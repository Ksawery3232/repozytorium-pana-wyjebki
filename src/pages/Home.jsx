import { ArrowDown, ArrowRight, ArrowUpRight, MoveUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import { products } from '../data.js';

export default function Home() {
  return <>
    <section className="container-shell pb-16 pt-8 md:pb-24 md:pt-12">

      <div className="relative grid min-h-[570px] overflow-hidden rounded-[8px] bg-[#d9d9cf] md:grid-cols-[.95fr_1.05fr]">

        <div className="relative z-10 flex flex-col justify-center px-7 py-12 md:px-14 md:py-16">

          

          <h1 className="display-title max-w-[540px] text-[clamp(3.5rem,7vw,6.6rem)] font-extrabold">
            Znajdź swój <br /> 
            
            <span className="relative inline-block">
              cel.
              
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 270 16" fill="none">
                
                <path d="M3 11C63 2 187 -1 265 7" stroke="#A2C536" strokeWidth="7" strokeLinecap="round"/>
                
              </svg>
            
            </span>
          
          </h1>

          <p className="mt-8 max-w-[330px] text-[14px] leading-7 text-neutral-600">
            Buty, które nie każą Ci zwalniać. Poznaj kolekcję stworzoną do codziennych wyzwań i małych wielkich przygód.
            </p>

          <div className="mt-9 flex flex-wrap items-center gap-5">
            
            <Link to="/sklep" className="btn-primary">
            
             Odkryj kolekcję <ArrowUpRight size={16} />
            
            </Link>
            
           
          
          </div>


          

        </div>

        <div className="relative min-h-[320px] md:min-h-full">

          <img 
            src="https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1400&q=90" 
            alt="Sneakersy z kolekcji KROK" 
            className="absolute inset-0 h-full w-full object-cover" 
          />

          <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
            
            <div>
              
              <p className="eyebrow text-white/70">Ruch to Twój wybór</p>
              
              <p className="mt-1 font-display text-2xl font-bold">Go your own way.</p>
            
            </div>
             
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/60">
              
              <MoveUpRight size={18}/>
             
              </span>
          
          </div>

        </div>

        <div className="absolute
         right-5 
         top-5 
         z-20 
         hidden
          h-[76px]
          w-[76px]
         rotate-12
          items-center
         justify-center
          rounded-full
          bg-lime 
          text-center
          text-[9px]
          font-extrabold
          uppercase leading-3 
          tracking-wider 
          md:flex">
            Step into<br/>your day
        </div>

      </div>

    </section>



    <section className="container-shell pb-20 md:pb-28">

      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="eyebrow mb-3 text-muted">Wybrane dla Ciebie</p>
          <h2 className="display-title text-4xl font-extrabold md:text-5xl">Bestsellery
            <span className="text-[#a5c936]">.</span>
          </h2>
        </div>
            
            <Link to="/sklep" className="hidden items-center gap-2 pb-1 text-xs font-bold sm:flex">
            Zobacz wszystkie <ArrowRight size={15}/>
            </Link>
      </div>

      <div 
        
        className="grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-4 md:gap-x-6">
        
        {products.slice(0, 4).map((product, index) => 
        
        <ProductCard key={product.id} product={product} index={index} />)}
        
      </div>

      <div className="mt-9 sm:hidden">
        
        <Link to="/sklep" className="btn-primary w-full">
        
        Zobacz wszystkie buty <ArrowRight size={15}/>
        
        </Link>
      
      </div>

    </section>



    <section className="bg-lime py-16 md:py-24">

      <div className="container-shell grid gap-10 md:grid-cols-2 md:items-center">

        <div>
          
          <p className="eyebrow mb-4">Mniej wymówek. Więcej ruchu.</p>
          
          <h2 className="display-title max-w-[540px] text-5xl font-extrabold md:text-7xl">Każdy dzień to nowa trasa.</h2>
          
        </div>

        <div className="md:pl-20">
          
          <p className="max-w-[390px] text-sm leading-7 text-ink/70">
          Od pierwszej kawy po ostatni przystanek. Wierzymy, że dobre buty powinny nadążać za Tobą — nie odwrotnie.
          </p>
          
          <Link to="/o-nas" className="mt-7 inline-flex items-center gap-3 text-sm font-extrabold">
          Poznaj KROK 
          
          
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/30">
          
            <ArrowUpRight size={16}/>
          
            </span>
          
          </Link>
        
        </div>

      </div>

    </section>



    <section className="container-shell py-20 md:py-28">

      <div className="grid gap-4 md:grid-cols-3">

        <div className="rounded-[5px] bg-[#eae9e2] p-7 md:col-span-1">
         
          <p className="eyebrow text-muted">01 / Na co dzień</p>
         
          <h3 className="mt-16 font-display text-3xl font-extrabold tracking-tight">Lifestyle</h3>
          
          <Link to="/sklep?category=Lifestyle" className="mt-4 inline-flex items-center gap-2 text-xs font-bold">
          Zobacz modele <ArrowUpRight size={14}/>
          </Link>
          
          </div>

        <div 
          className="relative min-h-[260px] overflow-hidden rounded-[5px] md:col-span-2">
          <img 
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=85" 
            alt="Sportowe buty KROK" 
            className="absolute inset-0 h-full w-full object-cover"
          />
          
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent"/>
         
          <div className="absolute bottom-7 left-7 text-white">
           
            <p className="eyebrow text-white/70">02 / W ruchu</p>
            
            <h3 className="mt-2 font-display text-4xl font-extrabold">Sport</h3>
           
            <Link to="/sklep?category=Sport" 
              className="mt-4 inline-flex items-center gap-2 text-xs font-bold">
                Zobacz modele <ArrowUpRight size={14}/>
               
                </Link>
                
          </div>
                
      </div>

      </div>

    </section>
    <section className="border-y border-black/5 py-8">
    <div 
     className="container-shell flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-center text-[10px] font-bold uppercase tracking-[.16em] text-muted sm:justify-between">
      
      <span>★ 30 dni na zwrot</span>
      
      <span>✳ Bezpieczne zakupy</span>
      
      <span>↗ Darmowa dostawa od 399 zł</span>
      
      <span>◉ Wsparcie, które pomaga</span>
      
      </div>
  
  </section>
  
  </>;
}
