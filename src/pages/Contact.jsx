import { useState } from 'react';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';

const initial = {
    name: '',
    email: '',
    subject: 'Pytanie o produkt',
    message: '',
    website: ''
};

export default function Contact() {
    const [form, setForm] = useState(initial);
    const [status, setStatus] = useState({ type: '', text: '' });
    const [sending, setSending] = useState(false);

    const update = (event) =>
        setForm((current) => ({
            ...current,
            [event.target.name]: event.target.value
        }));

    const submit = async (event) => {
        event.preventDefault();
        setStatus({ type: '', text: '' });
        setSending(true);

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(form)
            });

            const data = await response.json();

            if (!response.ok)
                throw new Error(data.message || 'Nie udało się wysłać wiadomości.');

            setStatus({
                type: 'success',
                text: `Dziękujemy! Wiadomość została przyjęta. Numer zgłoszenia: ${data.id}.`
            });

            setForm(initial);
        } catch (error) {
            setStatus({
                type: 'error',
                text: error.message || 'Wystąpił błąd połączenia. Spróbuj ponownie.'
            });
        } finally {
            setSending(false);
        }
    };

    return (
        <section className="container-shell pb-24 pt-14 md:pt-20">
        </section>
    );
}