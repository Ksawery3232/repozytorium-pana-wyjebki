import { ArrowUpRight, Compass, Heart, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function About() {
    return (
        <>
            <section className="container-shell pb-16 pt-14 md:pb-24 md:pt-20">
                <p className="eyebrow mb-5 text-muted">
                    Kilka słów o nas
                </p>

                <h1 className="display-title max-w-[930px] text-6xl font-extrabold md:text-[100px]">
                    Wierzymy w drogę,
                    <span className="text-[#a5c936]"> nie w metę.</span>
                </h1>

                <div className="mt-12 grid gap-8 md:grid-cols-2 md:items-end">
                    <div className="aspect-[5/4] overflow-hidden rounded-[5px]">
                        <img
                            src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85"
                            alt="Miejska codzienność i ruch"
                            className="h-full w-full object-cover"
                        />
                    </div>

                    <div className="pb-3 md:pl-12">
                        <p className="text-lg leading-8">
                            KROK powstał z prostej myśli: dobre buty dają swobodę.
                            Nie musisz planować każdego kroku — wystarczy, że masz
                            ochotę ruszyć przed siebie.
                        </p>

                        <p className="mt-5 text-sm leading-7 text-muted">
                            Tworzymy starannie dobraną kolekcję modeli, które łączą
                            codzienną wygodę, funkcjonalność i ponadczasowy styl.
                            Bez zbędnego hałasu. Z myślą o tym, co naprawdę ważne.
                        </p>

                        <Link to="/sklep" className="btn-primary mt-8">
                            Poznaj kolekcję
                            <ArrowUpRight size={16} />
                        </Link>
                    </div>
                </div>
            </section>

            <section className="bg-ink py-16 text-white md:py-24">
                <div className="container-shell">
                    <p className="eyebrow mb-5 text-white/40">
                        Nasze wartości
                    </p>

                    <h2 className="display-title max-w-[600px] text-5xl font-extrabold md:text-7xl">
                        Proste zasady. Dobry kierunek.
                    </h2>

                    <div className="mt-14 grid gap-10 md:grid-cols-3">
                        <div className="border-t border-white/20 pt-6">
                            <Compass className="text-lime" size={25} />

                            <h3 className="mt-7 font-display text-2xl font-bold">
                                Swoboda
                            </h3>

                            <p className="mt-3 text-sm leading-6 text-white/55">
                                Wybierasz własne tempo. My dbamy o to, żeby nic
                                nie stało Ci na drodze.
                            </p>
                        </div>

                        <div className="border-t border-white/20 pt-6">
                            <Heart className="text-lime" size={25} />

                            <h3 className="mt-7 font-display text-2xl font-bold">
                                Komfort
                            </h3>

                            <p className="mt-3 text-sm leading-6 text-white/55">
                                Wygoda to nie dodatek. To punkt wyjścia przy
                                wyborze każdego modelu.
                            </p>
                        </div>

                        <div className="border-t border-white/20 pt-6">
                            <Leaf className="text-lime" size={25} />

                            <h3 className="mt-7 font-display text-2xl font-bold">
                                Świadomy wybór
                            </h3>

                            <p className="mt-3 text-sm leading-6 text-white/55">
                                Stawiamy na przemyślane zakupy i rzeczy, które
                                mają służyć dłużej niż jeden sezon.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="container-shell py-20 text-center md:py-28">
                <p className="eyebrow mb-4 text-muted">
                    Twój ruch
                </p>

                <h2 className="display-title mx-auto max-w-[700px] text-5xl font-extrabold md:text-7xl">
                    Gotowy na kolejny krok?
                </h2>

                <Link to="/sklep" className="btn-primary mt-8">
                    Przejdź do sklepu
                    <ArrowUpRight size={16} />
                </Link>
            </section>
        </>
    );
}