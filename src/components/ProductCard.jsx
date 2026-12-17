import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../data.js';

export default function ProductCard({ product, index = 0 }) {
  return <article className="product-card group">
    <Link to={`/produkt/${product.slug}`} className="block">
      <div className="relative aspect-[4/4.5] overflow-hidden rounded-[5px] bg-[#ecebe5]">
        <img src={product.image} alt={product.name} loading={index > 3 ? 'lazy' : 'eager'} className="product-image h-full w-full object-cover" />
        {product.badge && <span className="absolute left-3 top-3 rounded-full bg-paper px-3 py-1.5 text-[9px] font-bold uppercase tracking-[.12em]">{product.badge}</span>}
        <span className="absolute bottom-3 right-3 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-lime opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100"><ArrowUpRight size={17} /></span>
      </div>
      <div className="flex items-start justify-between gap-3 pt-4">
        <div><h3 className="text-[14px] font-bold">{product.name}</h3><p className="mt-1 text-[11px] text-muted">{product.category} · {product.color}</p></div>
        <div className="shrink-0 text-right"><p className="text-[14px] font-bold">{formatPrice(product.price)}</p>{product.oldPrice && <p className="mt-0.5 text-[11px] text-muted line-through">{formatPrice(product.oldPrice)}</p>}</div>
      </div>
    </Link>
  </article>;
}
