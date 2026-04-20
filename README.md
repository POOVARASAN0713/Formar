# Formar App

Buy, sell, and delivery flow in one app.

## Pages

1. **Login** — Mobile number, email, OTP, then register.
2. **Buy** — Search products, set quantity, optional delivery address, place order, track my orders.
3. **Sell** — Add product (name, quantity, price, offer, location), view my listings.
4. **Delivery** — See order notifications, assign orders to delivery, track pickup (seller) and delivery (buyer) locations, update status: pending → picked → in transit → delivered.

## Run

```bash
npm install
npm run dev
```

Open the URL shown (e.g. http://localhost:5173). Register on Login, then use Buy, Sell, and Delivery.

## Build

```bash
npm run build
npm run preview
```

Data is stored in browser `localStorage` (no backend).
