export const products = [
  {
    id: 'urban-01', slug: 'urban-runner', name: 'Urban Runner', category: 'Lifestyle', price: 429, oldPrice: 499, badge: 'Bestseller', color: 'Kremowy / szary',
    image: 'https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=1000&q=85',
    description: 'Lekka sylwetka, miękka amortyzacja i uniwersalny charakter. Urban Runner sprawdzi się w drodze do pracy, na mieście i podczas weekendowych spacerów.',
    details: ['Oddychająca cholewka z materiałów tekstylnych', 'Amortyzująca podeszwa z pianki', 'Wyjmowana wkładka', 'Gumowy bieżnik poprawiający przyczepność'],
    sizes: [39, 40, 41, 42, 43, 44, 45],
  },
  {
    id: 'court-02', slug: 'court-classic', name: 'Court Classic', category: 'Lifestyle', price: 359, color: 'Biały / zielony', badge: 'Nowość',
    image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=1000&q=85',
    description: 'Minimalistyczne sneakersy inspirowane klasycznym stylem kortowym. Pasują do codziennych zestawów i nie wychodzą z mody.',
    details: ['Syntetyczna cholewka łatwa w czyszczeniu', 'Miękka tekstylna wyściółka', 'Płaska, stabilna podeszwa', 'Klasyczne sznurowanie'],
    sizes: [39, 40, 41, 42, 43, 44],
  },
  {
    id: 'trail-03', slug: 'trail-motion', name: 'Trail Motion', category: 'Outdoor', price: 519, oldPrice: 579, color: 'Piaskowy / czarny',
    image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1000&q=85',
    description: 'Pewny krok poza utartym szlakiem. Trail Motion łączy wygodę z konstrukcją przygotowaną na zmienną nawierzchnię.',
    details: ['Wzmocniony nosek i pięta', 'Podeszwa z agresywniejszym bieżnikiem', 'Stabilizująca konstrukcja', 'Wytrzymałe materiały tekstylne'],
    sizes: [40, 41, 42, 43, 44, 45, 46],
  },
  {
    id: 'tempo-04', slug: 'tempo-light', name: 'Tempo Light', category: 'Sport', price: 469, color: 'Biały / pomarańczowy', badge: 'Lekkość',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=85',
    description: 'Dynamiczne buty do treningów i aktywnego dnia. Elastyczna konstrukcja pozwala swobodnie poruszać się w swoim tempie.',
    details: ['Lekka, przewiewna cholewka', 'Sprężysta podeszwa środkowa', 'Elastyczne dopasowanie', 'Przyczepna podeszwa zewnętrzna'],
    sizes: [39, 40, 41, 42, 43, 44, 45],
  },
  {
    id: 'retro-05', slug: 'retro-line', name: 'Retro Line', category: 'Lifestyle', price: 389, color: 'Biały / granatowy',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=85',
    description: 'Ponadczasowa forma z subtelnymi detalami. Retro Line to wygodny model, który dobrze wygląda niezależnie od sezonu.',
    details: ['Miękka wkładka', 'Wytrzymała cholewka', 'Klasyczny profil podeszwy', 'Tekstylna wyściółka'],
    sizes: [39, 40, 41, 42, 43, 44],
  },
  {
    id: 'street-06', slug: 'street-form', name: 'Street Form', category: 'Lifestyle', price: 449, color: 'Czarny / grafitowy', badge: 'Limitowana seria',
    image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=1000&q=85',
    description: 'Mocniejsza sylwetka i miejski charakter. Street Form łączy wyrazisty wygląd z wygodą noszenia przez cały dzień.',
    details: ['Warstwowa konstrukcja cholewki', 'Amortyzująca podeszwa', 'Miękki kołnierz wokół kostki', 'Gumowe elementy podeszwy'],
    sizes: [40, 41, 42, 43, 44, 45],
  },
  {
    id: 'active-07', slug: 'active-flow', name: 'Active Flow', category: 'Sport', price: 499, color: 'Szary / limonkowy',
    image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=1000&q=85',
    description: 'Wszechstronny model dla osób, które lubią być w ruchu. Dobrze sprawdzi się podczas treningu i codziennych aktywności.',
    details: ['Przewiewna konstrukcja', 'Amortyzacja na całej długości', 'Wzmocniona pięta', 'Elastyczna podeszwa'],
    sizes: [39, 40, 41, 42, 43, 44, 45, 46],
  },
  {
    id: 'daily-08', slug: 'daily-essential', name: 'Daily Essential', category: 'Lifestyle', price: 329, color: 'Beżowy / kremowy',
    image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1000&q=85',
    description: 'Prosty wybór na każdy dzień. Stonowana kolorystyka i wygodna konstrukcja sprawiają, że łatwo dopasujesz je do swojej garderoby.',
    details: ['Lekka cholewka', 'Wygodna wkładka', 'Elastyczna podeszwa', 'Uniwersalny design'],
    sizes: [38, 39, 40, 41, 42, 43, 44],
  },
];

export const categories = ['Wszystkie', 'Lifestyle', 'Sport', 'Outdoor'];
export const formatPrice = (price) => new Intl.NumberFormat('pl-PL', { style: 'currency', currency: 'PLN', maximumFractionDigits: 0 }).format(price);
