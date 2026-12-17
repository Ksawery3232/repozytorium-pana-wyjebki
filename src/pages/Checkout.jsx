import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { formatPrice } from '../data.js';
import { useCart } from '../context/CartContext.jsx';

const emptyForm = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    street: '',
    postalCode: '',
    city: '',
    notes: ''
};

export function Checkout() {
    const { items, subtotal, clearCart } = useCart();

    const [form, setForm] = useState(emptyForm);
    const [accepted, setAccepted] = useState(false);
    const [error, setError] = useState('');
    const [sending, setSending] = useState(false);

    const navigate = useNavigate();

    const shipping = subtotal === 0 || subtotal >= 399 ? 0 : 15;

    const update = (e) =>
        setForm((current) => ({
            ...current,
            [e.target.name]: e.target.value
        }));

    const submit = async (e) => {
        e.preventDefault();
        setError('');

        if (!accepted)
            return setError(
                'Zaakceptuj zgodę na przetwarzanie danych w celu realizacji zamówienia.'
            );

        setSending(true);

        try {
            const response = await fetch('/api/order', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    customer: form,
                    items,
                    subtotal,
                    shipping,
                    total: subtotal + shipping
                })
            });

            const data = await response.json();

            if (!response.ok)
                throw new Error(
                    data.message || 'Nie udało się złożyć zamówienia.'
                );

            clearCart();
            navigate(`/zamowienie/potwierdzenie/${data.id}`);
        } catch (err) {
            setError(err.message || 'Wystąpił błąd połączenia.');
        } finally {
            setSending(false);
        }
    };

    if (!items.length)
        return (
            <div className="container-shell py-28 text-center">
                <h1 className="font-display text-3xl font-bold">
                    Twój koszyk jest pusty.
                </h1>

                <Link to="/sklep" className="btn-primary mt-6">
                    Wróć do sklepu
                </Link>
            </div>
        );

    return (
        <section className="container-shell pb-24 pt-14 md:pt-20">
            <Link
                to="/koszyk"
                className="mb-7 inline-flex items-center gap-2 text-xs font-semibold text-muted"
            >
                <ArrowLeft size={14} />
                Wróć do koszyka
            </Link>

            <p className="eyebrow mb-4 text-muted">
                Finalizacja
            </p>

            <h1 className="display-title text-6xl font-extrabold md:text-8xl">
                Dane do
                <span className="text-[#a5c936]"> wysyłki.</span>
            </h1>

            <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_360px]">
                <form
                    onSubmit={submit}
                    className="rounded-[6px] bg-white p-6 shadow-soft md:p-9"
                >
                    <h2 className="font-display text-2xl font-extrabold">
                        Dane kontaktowe
                    </h2>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                        {[
                            ['firstName', 'Imię', 'Anna'],
                            ['lastName', 'Nazwisko', 'Kowalska'],
                            ['email', 'E-mail', 'anna@email.com'],
                            ['phone', 'Telefon', '500 100 200']
                        ].map(([name, label, placeholder]) => (
                            <label key={name}>
                                <span className="mb-2 block text-xs font-bold">
                                    {label} *
                                </span>

                                <input
                                    className="input-field"
                                    name={name}
                                    value={form[name]}
                                    onChange={update}
                                    placeholder={placeholder}
                                    required
                                    type={name === 'email' ? 'email' : 'text'}
                                    maxLength={160}
                                />
                            </label>
                        ))}
                    </div>

                    <h2 className="mt-9 font-display text-2xl font-extrabold">
                        Adres dostawy
                    </h2>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                        <label className="sm:col-span-2">
                            <span className="mb-2 block text-xs font-bold">
                                Ulica i numer *
                            </span>

                            <input
                                className="input-field"
                                name="street"
                                value={form.street}
                                onChange={update}
                                placeholder="ul. Przykładowa 12/3"
                                required
                                maxLength={180}
                            />
                        </label>

                        <label>
                            <span className="mb-2 block text-xs font-bold">
                                Kod pocztowy *
                            </span>

                            <input
                                className="input-field"
                                name="postalCode"
                                value={form.postalCode}
                                onChange={update}
                                placeholder="00-000"
                                pattern="[0-9]{2}-[0-9]{3}"
                                required
                            />
                        </label>

                        <label>
                            <span className="mb-2 block text-xs font-bold">
                                Miasto *
                            </span>

                            <input
                                className="input-field"
                                name="city"
                                value={form.city}
                                onChange={update}
                                placeholder="Warszawa"
                                required
                                maxLength={100}
                            />
                        </label>
                    </div>

                    <label className="mt-5 block">
                        <span className="mb-2 block text-xs font-bold">
                            Uwagi do zamówienia (opcjonalnie)
                        </span>

                        <textarea
                            className="input-field min-h-[90px]"
                            name="notes"
                            value={form.notes}
                            onChange={update}
                            placeholder="Dodatkowe informacje..."
                            maxLength={1000}
                        />
                    </label>

                    <label className="mt-6 flex cursor-pointer items-start gap-3 text-xs leading-5 text-muted">
                        <input
                            type="checkbox"
                            checked={accepted}
                            onChange={(e) => setAccepted(e.target.checked)}
                            className="mt-0.5 accent-[#a4c33a]"
                        />

                        <span>
                            Wyrażam zgodę na przetwarzanie podanych danych
                            w celu obsługi zamówienia. *
                        </span>
                    </label>

                    {error && (
                        <p
                            role="alert"
                            className="mt-4 rounded-lg bg-red-50 p-3 text-xs text-red-700"
                        >
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={sending}
                        className="btn-primary mt-7 w-full sm:w-auto"
                    >
                        {sending ? 'Przetwarzanie...' : 'Złóż zamówienie'}
                        <ArrowRight size={16} />
                    </button>

                    <p className="mt-3 text-[10px] leading-5 text-muted">
                        To demonstracyjny proces zamówienia — nie pobieramy
                        płatności online.
                    </p>
                </form>

                <aside className="h-fit rounded-[6px] bg-[#eeede7] p-6">
                    <h2 className="font-display text-2xl font-extrabold">
                        Twoje zamówienie
                    </h2>

                    <div className="mt-6 space-y-4">
                        {items.map((item) => (
                            <div
                                key={`${item.id}-${item.size}`}
                                className="flex justify-between gap-3 text-xs"
                            >
                                <div>
                                    <p className="font-bold">
                                        {item.name}
                                    </p>

                                    <p className="mt-1 text-muted">
                                        Rozmiar {item.size} · {item.quantity} szt.
                                    </p>
                                </div>

                                <span className="shrink-0 font-bold">
                                    {formatPrice(item.price * item.quantity)}
                                </span>
                            </div>
                        ))}
                    </div>

                    <div className="mt-6 space-y-3 border-t border-black/10 pt-5 text-sm">
                        <div className="flex justify-between">
                            <span className="text-muted">
                                Produkty
                            </span>

                            <b>{formatPrice(subtotal)}</b>
                        </div>

                        <div className="flex justify-between">
                            <span className="text-muted">
                                Dostawa
                            </span>

                            <b>
                                {shipping ? formatPrice(shipping) : 'Gratis'}
                            </b>
                        </div>

                        <div className="flex justify-between border-t border-black/10 pt-4 text-base">
                            <b>Razem</b>

                            <b>{formatPrice(subtotal + shipping)}</b>
                        </div>
                    </div>
                </aside>
            </div>
        </section>
    );
}

export function OrderConfirmation() {
    const { id } = useParams();

    return (
        <section className="container-shell flex min-h-[65vh] flex-col items-center justify-center py-20 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-lime">
                <CheckCircle2 size={30} />
            </span>

            <p className="eyebrow mt-7 text-muted">
                Dziękujemy za zamówienie
            </p>

            <h1 className="display-title mt-3 max-w-[700px] text-5xl font-extrabold md:text-7xl">
                To dobry
                <span className="text-[#a5c936]"> krok.</span>
            </h1>

            <p className="mt-6 max-w-[440px] text-sm leading-7 text-muted">
                Twoje zamówienie zostało zapisane. Numer zamówienia:
                <strong className="text-ink">{id}</strong>.
                To wersja demonstracyjna sklepu — nie została pobrana żadna płatność.
            </p>

            <Link to="/sklep" className="btn-primary mt-8">
                Wróć do sklepu
                <ArrowRight size={16} />
            </Link>
        </section>
    );
}