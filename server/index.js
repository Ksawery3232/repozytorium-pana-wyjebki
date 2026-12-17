import express from 'express';
import { randomBytes } from 'node:crypto';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { products } from '../src/data.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, 'data');
const app = express();
const PORT = Number(process.env.PORT || 3001);

app.use(express.json({ limit: '30kb' }));

const requests = new Map();
function rateLimit(req, res, next) {
  const key = req.ip || 'unknown';
  const now = Date.now();
  const previous = requests.get(key) || [];
  const recent = previous.filter((timestamp) => now - timestamp < 60_000);
  if (recent.length >= 8) return res.status(429).json({ message: 'Zbyt wiele prób. Spróbuj ponownie za minutę.' });
  recent.push(now);
  requests.set(key, recent);
  next();
}

function clean(value, maxLength = 500) {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
}
function validEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 160;
}
async function readRecords(fileName) {
  const fullPath = path.join(DATA_DIR, fileName);
  try {
    const content = await readFile(fullPath, 'utf8');
    const parsed = JSON.parse(content);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
}
async function appendRecord(fileName, record) {
  await mkdir(DATA_DIR, { recursive: true });
  const records = await readRecords(fileName);
  records.push(record);
  await writeFile(path.join(DATA_DIR, fileName), `${JSON.stringify(records, null, 2)}\n`, 'utf8');
}
function createId(prefix) {
  const date = new Date().toISOString().slice(2, 10).replaceAll('-', '');
  return `${prefix}-${date}-${randomBytes(3).toString('hex').toUpperCase()}`;
}

app.get('/api/health', (_req, res) => res.json({ status: 'ok', service: 'KROK store API' }));

app.post('/api/contact', rateLimit, async (req, res) => {
  try {
    const name = clean(req.body?.name, 100);
    const email = clean(req.body?.email, 160).toLowerCase();
    const subject = clean(req.body?.subject, 100) || 'Inne';
    const message = clean(req.body?.message, 3000);
    const website = clean(req.body?.website, 200);

    // Honeypot: bot submissions receive a neutral success response but are not stored.
    if (website) return res.status(200).json({ id: 'OK' });
    if (name.length < 2 || !validEmail(email) || message.length < 10) {
      return res.status(400).json({ message: 'Sprawdź imię, adres e-mail i treść wiadomości.' });
    }

    const id = createId('MSG');
    await appendRecord('messages.json', { id, name, email, subject, message, createdAt: new Date().toISOString(), status: 'new' });
    return res.status(201).json({ id, message: 'Wiadomość została zapisana.' });
  } catch (error) {
    console.error('Contact endpoint error:', error);
    return res.status(500).json({ message: 'Błąd serwera podczas zapisywania wiadomości.' });
  }
});

app.post('/api/order', rateLimit, async (req, res) => {
  try {
    const customerInput = req.body?.customer || {};
    const customer = {
      firstName: clean(customerInput.firstName, 80),
      lastName: clean(customerInput.lastName, 80),
      email: clean(customerInput.email, 160).toLowerCase(),
      phone: clean(customerInput.phone, 40),
      street: clean(customerInput.street, 180),
      postalCode: clean(customerInput.postalCode, 6),
      city: clean(customerInput.city, 100),
      notes: clean(customerInput.notes, 1000),
    };
    if (customer.firstName.length < 2 || customer.lastName.length < 2 || !validEmail(customer.email) ||
        customer.phone.length < 6 || customer.street.length < 3 || !/^\d{2}-\d{3}$/.test(customer.postalCode) || customer.city.length < 2) {
      return res.status(400).json({ message: 'Uzupełnij poprawnie wszystkie wymagane dane dostawy.' });
    }

    const incomingItems = Array.isArray(req.body?.items) ? req.body.items : [];
    if (!incomingItems.length || incomingItems.length > 30) return res.status(400).json({ message: 'Koszyk jest pusty lub zawiera nieprawidłowe dane.' });

    const verifiedItems = [];
    for (const incoming of incomingItems) {
      const product = products.find((item) => item.id === incoming.id);
      const size = Number(incoming.size);
      const quantity = Number(incoming.quantity);
      if (!product || !product.sizes.includes(size) || !Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
        return res.status(400).json({ message: 'Jeden z produktów ma nieprawidłowy rozmiar lub ilość. Odśwież koszyk.' });
      }
      verifiedItems.push({ id: product.id, name: product.name, size, quantity, unitPrice: product.price, lineTotal: product.price * quantity });
    }

    const subtotal = verifiedItems.reduce((sum, item) => sum + item.lineTotal, 0);
    const shipping = subtotal >= 399 ? 0 : 15;
    const id = createId('KR');
    const order = {
      id,
      customer,
      items: verifiedItems,
      subtotal,
      shipping,
      total: subtotal + shipping,
      paymentStatus: 'not-paid-demo',
      status: 'demo-order',
      createdAt: new Date().toISOString(),
    };
    await appendRecord('orders.json', order);
    return res.status(201).json({ id, message: 'Zamówienie zostało zapisane.' });
  } catch (error) {
    console.error('Order endpoint error:', error);
    return res.status(500).json({ message: 'Błąd serwera podczas zapisywania zamówienia.' });
  }
});

app.use((err, _req, res, _next) => {
  if (err instanceof SyntaxError && 'body' in err) return res.status(400).json({ message: 'Nieprawidłowe dane formularza.' });
  console.error(err);
  return res.status(500).json({ message: 'Wystąpił nieoczekiwany błąd.' });
});

app.listen(PORT, () => console.log(`KROK API działa na http://localhost:${PORT}`));
