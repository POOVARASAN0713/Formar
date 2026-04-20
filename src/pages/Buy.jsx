import { useState, useMemo } from 'react'
import { useFormar } from '../context/FormarContext'
import styles from './Buy.module.css'

export default function Buy() {
  const { user, products, placeOrder, orders } = useFormar()
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [deliveryAddress, setDeliveryAddress] = useState('')
  const [placed, setPlaced] = useState(null)
  const myOrders = orders.filter((o) => o.buyerId === user?.id)

  const filtered = useMemo(() => {
    if (!search.trim()) return products
    const q = search.toLowerCase()
    return products.filter(
      (p) =>
        p.name?.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q)
    )
  }, [products, search])

  const handlePlaceOrder = () => {
    if (!selected || quantity < 1) return
    const order = placeOrder({
      productId: selected.id,
      productName: selected.name,
      quantity,
      price: selected.price,
      total: selected.price * quantity,
      sellerLocation: selected.location,
      sellerName: selected.sellerName,
      buyerLocation: deliveryAddress.trim() || 'Address to be shared',
    })
    setPlaced(order)
    setSelected(null)
    setQuantity(1)
    setDeliveryAddress('')
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Buy</h1>
      <p className={styles.subtitle}>Search products, set quantity and place order</p>

      <div className={styles.searchWrap}>
        <input
          type="search"
          className={styles.search}
          placeholder="Search product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className={styles.grid}>
        {filtered.map((p) => (
          <div
            key={p.id}
            className={`${styles.card} ${selected?.id === p.id ? styles.selected : ''}`}
            onClick={() => setSelected(p)}
          >
            <div className={styles.cardName}>{p.name}</div>
            <div className={styles.cardMeta}>
              ₹{p.price} · {p.quantity} in stock · {p.location}
            </div>
            {p.offer && <span className={styles.badge}>{p.offer}</span>}
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className={styles.empty}>No products found. Try selling something first.</p>
      )}

      {selected && (
        <div className={styles.panel}>
          <h3>{selected.name}</h3>
          <p className={styles.panelMeta}>
            ₹{selected.price} · Seller: {selected.sellerName} · {selected.location}
          </p>
          <label className={styles.label}>Quantity</label>
          <input
            type="number"
            min={1}
            max={selected.quantity}
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value) || 1)}
            className={styles.input}
          />
          <label className={styles.label}>Delivery address (optional)</label>
          <input
            type="text"
            className={styles.input}
            placeholder="Where to deliver"
            value={deliveryAddress}
            onChange={(e) => setDeliveryAddress(e.target.value)}
            style={{ maxWidth: '100%' }}
          />
          <p className={styles.total}>Total: ₹{selected.price * quantity}</p>
          <div className={styles.panelActions}>
            <button type="button" className={styles.btnSecondary} onClick={() => setSelected(null)}>
              Cancel
            </button>
            <button type="button" className={styles.btn} onClick={handlePlaceOrder}>
              Place order
            </button>
          </div>
        </div>
      )}

      {placed && (
        <div className={styles.toast}>
          Order placed. ID: {placed.id.slice(0, 8)}… <button type="button" onClick={() => setPlaced(null)}>×</button>
        </div>
      )}

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Track my orders</h2>
        {myOrders.length === 0 ? (
          <p className={styles.empty}>No orders yet.</p>
        ) : (
          <ul className={styles.orderList}>
            {myOrders.map((o) => (
              <li key={o.id} className={styles.orderItem}>
                <span>{o.productName} × {o.quantity}</span>
                <span>₹{o.total}</span>
                <span className={styles.status}>{o.status}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
