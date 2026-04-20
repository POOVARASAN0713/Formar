import { useState } from 'react'
import { useFormar } from '../context/FormarContext'
import styles from './Sell.module.css'

export default function Sell() {
  const { user, products, addProduct } = useFormar()
  const [name, setName] = useState('')
  const [quantity, setQuantity] = useState('')
  const [price, setPrice] = useState('')
  const [offer, setOffer] = useState('')
  const [location, setLocation] = useState('')
  const [success, setSuccess] = useState(null)

  const myProducts = products.filter((p) => p.sellerId === user?.id)

  const handleSubmit = (e) => {
    e.preventDefault()
    const q = Number(quantity)
    const p = Number(price)
    if (!name.trim() || !q || q < 1 || !p || p < 0) return
    addProduct({
      name: name.trim(),
      quantity: q,
      price: p,
      offer: offer.trim() || undefined,
      location: location.trim() || 'Not set',
    })
    setSuccess(name)
    setName('')
    setQuantity('')
    setPrice('')
    setOffer('')
    setLocation('')
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Sell</h1>
      <p className={styles.subtitle}>Add product, quantity, price, offer and location</p>

      <form className={styles.form} onSubmit={handleSubmit}>
        <label className={styles.label}>Product name</label>
        <input
          type="text"
          className={styles.input}
          placeholder="e.g. Wheat, Rice"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <label className={styles.label}>Quantity</label>
        <input
          type="number"
          min={1}
          className={styles.input}
          placeholder="e.g. 100"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          required
        />
        <label className={styles.label}>Price (₹/unit)</label>
        <input
          type="number"
          min={0}
          step={0.01}
          className={styles.input}
          placeholder="e.g. 25"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
        <label className={styles.label}>Offer (optional)</label>
        <input
          type="text"
          className={styles.input}
          placeholder="e.g. 10% off on 50+ kg"
          value={offer}
          onChange={(e) => setOffer(e.target.value)}
        />
        <label className={styles.label}>Location</label>
        <input
          type="text"
          className={styles.input}
          placeholder="City, area or address"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        <button type="submit" className={styles.btn}>
          Add listing
        </button>
      </form>

      {success && (
        <div className={styles.toast}>
          “{success}” added. <button type="button" onClick={() => setSuccess(null)}>×</button>
        </div>
      )}

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>My listings</h2>
        {myProducts.length === 0 ? (
          <p className={styles.empty}>No listings yet.</p>
        ) : (
          <ul className={styles.list}>
            {myProducts.map((p) => (
              <li key={p.id} className={styles.item}>
                <span className={styles.itemName}>{p.name}</span>
                <span>Qty: {p.quantity} · ₹{p.price}/unit · {p.location}</span>
                {p.offer && <span className={styles.badge}>{p.offer}</span>}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
