import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../data.js';
import { useCart } from '../context/CartContext.jsx';

export default function Cart() {
    const { items, subtotal, removeItem, updateQuantity } = useCart();

    const shipping = subtotal === 0 || subtotal >= 399 ? 0 : 15;

    return (
        <section className="container-shell min-h-[60vh] pb-24 pt-14 md:pt-20">
            <p className="eyebrow mb-4 text-muted">
                Jeszcze jeden krok
            </p>

            <h1 className="display-title text-6xl font-extrabold md:text-8xl">
                Twój koszyk
                <span className="text-[#a5c936]">.</span>
            </h1>

            {!items.length ? (
                <div className="mt-14 rounded-[6px] bg-[#eeede7] px-5 py-20 text-center">
                    <ShoppingBag
                        className="mx-auto text-muted"
                        size={34}
                    />

                    <h2 className="mt-5 font-display text-2xl font-bold">
                        Koszyk czeka na pierwszy krok.
                    </h2>

                    <p className="mt-2 text-sm text-muted">
                        Dodaj do niego model, który Ci się spodobał.
                    </p>

                    <Link to="/sklep" className="btn-primary mt-7">
                        Przejdź do sklepu
                        <ArrowRight size={15} />
                    </Link>
                </div>
            ) : (
                <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_360px]">
                    <div className="space-y-0">
                        {items.map((item) => (
                            <div
                                key={`${item.id}-${item.size}`}
                                className="flex gap-4 border-b border-black/10 py-5 first:pt-0"
                            >
                                <Link
                                    to={`/produkt/${item.slug}`}
                                    className="h-28 w-28 shrink-0 overflow-hidden rounded bg-[#ecebe5]"
                                >
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="h-full w-full object-cover"
                                    />
                                </Link>

                                <div className="flex min-w-0 flex-1 flex-col justify-between sm:flex-row sm:items-center">
                                    <div>
                                        <Link
                                            to={`/produkt/${item.slug}`}
                                            className="text-sm font-bold hover:underline"
                                        >
                                            {item.name}
                                        </Link>

                                        <p className="mt-1 text-xs text-muted">
                                            Rozmiar: {item.size}
                                        </p>

                                        <p className="mt-2 text-xs font-bold">
                                            {formatPrice(item.price)}
                                        </p>
                                    </div>

                                    <div className="mt-4 flex items-center justify-between gap-5 sm:mt-0">
                                        <div className="flex h-9 items-center rounded-full border border-black/15">
                                            <button
                                                onClick={() =>
                                                    updateQuantity(
                                                        item.id,
                                                        item.size,
                                                        item.quantity - 1
                                                    )
                                                }
                                                className="px-2.5"
                                                aria-label="Zmniejsz ilość"
                                            >
                                                <Minus size={12} />
                                            </button>

                                            <span className="min-w-5 text-center text-xs font-bold">
                                                {item.quantity}
                                            </span>

                                            <button
                                                onClick={() =>
                                                    updateQuantity(
                                                        item.id,
                                                        item.size,
                                                        item.quantity + 1
                                                    )
                                                }
                                                className="px-2.5"
                                                aria-label="Zwiększ ilość"
                                            >
                                                <Plus size={12} />
                                            </button>
                                        </div>

                                        <p className="w-20 text-right text-sm font-bold">
                                            {formatPrice(item.price * item.quantity)}
                                        </p>

                                        <button
                                            onClick={() =>
                                                removeItem(item.id, item.size)
                                            }
                                            className="text-muted hover:text-red-600"
                                            aria-label={`Usuń ${item.name}`}
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}

                        <Link
                            to="/sklep"
                            className="mt-6 inline-flex items-center gap-2 text-xs font-bold text-muted hover:text-ink"
                        >
                            ← Kontynuuj zakupy
                        </Link>
                    </div>

                    <aside className="h-fit rounded-[6px] bg-white p-6 shadow-soft">
                        <h2 className="font-display text-2xl font-extrabold">
                            Podsumowanie
                        </h2>

                        <div className="mt-7 flex justify-between text-sm">
                            <span className="text-muted">
                                Wartość produktów
                            </span>

                            <span className="font-bold">
                                {formatPrice(subtotal)}
                            </span>
                        </div>

                        <div className="mt-4 flex justify-between text-sm">
                            <span className="text-muted">
                                Dostawa
                            </span>

                            <span className="font-bold">
                                {shipping === 0 ? 'Gratis' : formatPrice(shipping)}
                            </span>
                        </div>

                        {subtotal < 399 && (
                            <p className="mt-3 rounded bg-[#f3f5e9] p-3 text-[11px] leading-5 text-muted">
                                Do darmowej dostawy brakuje {formatPrice(399 - subtotal)}.
                            </p>
                        )}

                        <div className="mt-6 border-t border-black/10 pt-5">
                            <div className="flex justify-between">
                                <span className="text-sm font-bold">
                                    Razem
                                </span>

                                <span className="text-lg font-extrabold">
                                    {formatPrice(subtotal + shipping)}
                                </span>
                            </div>

                            <p className="mt-1 text-[10px] text-muted">
                                Cena zawiera podatek VAT.
                            </p>
                        </div>

                        <Link
                            to="/zamowienie"
                            className="btn-primary mt-7 w-full"
                        >
                            Przejdź do zamówienia
                            <ArrowRight size={15} />
                        </Link>

                        <p className="mt-4 text-center text-[10px] leading-5 text-muted">
                            Bezpieczne zakupy · 30 dni na zwrot
                        </p>
                    </aside>
                </div>
            )}
        </section>
    );
}