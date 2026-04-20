import { useState } from 'react'
import { useFormar } from '../context/FormarContext'
import styles from './Delivery.module.css'

const STATUS_STEPS = ['pending', 'picked', 'in_transit', 'delivered']

export default function Delivery() {
  const { orders, deliveryJobs, addDeliveryJob, updateDeliveryStatus } = useFormar()
  const [selectedOrderId, setSelectedOrderId] = useState('')

  const assignToDelivery = () => {
    const order = orders.find((o) => o.id === selectedOrderId)
    if (!order) return
    addDeliveryJob({
      orderId: order.id,
      productName: order.productName,
      quantity: order.quantity,
      buyerName: order.buyerName,
      sellerLocation: order.sellerLocation,
      buyerLocation: order.buyerLocation || 'Address to be shared',
      status: 'pending',
    })
    setSelectedOrderId('')
  }

  const jobs = deliveryJobs

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Delivery</h1>
      <p className={styles.subtitle}>Order notifications, pickup from seller, deliver to buyer, track locations</p>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Order notifications</h2>
        <p className={styles.hint}>Assign an order to delivery</p>
        <div className={styles.assignRow}>
          <select
            className={styles.select}
            value={selectedOrderId}
            onChange={(e) => setSelectedOrderId(e.target.value)}
          >
            <option value="">Select order</option>
            {orders.map((o) => (
              <option key={o.id} value={o.id}>
                {o.productName} × {o.quantity} — {o.buyerName}
              </option>
            ))}
          </select>
          <button
            type="button"
            className={styles.btn}
            onClick={assignToDelivery}
            disabled={!selectedOrderId}
          >
            Assign to delivery
          </button>
        </div>
        {orders.length === 0 && (
          <p className={styles.empty}>No orders to deliver yet. Place orders from Buy.</p>
        )}
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Delivery jobs — track locations</h2>
        {jobs.length === 0 ? (
          <p className={styles.empty}>No delivery jobs yet.</p>
        ) : (
          <ul className={styles.jobList}>
            {jobs.map((job) => (
              <li key={job.id} className={styles.job}>
                <div className={styles.jobHeader}>
                  <span className={styles.jobName}>{job.productName} × {job.quantity}</span>
                  <span className={styles.statusBadge} data-status={job.status}>
                    {job.status.replace('_', ' ')}
                  </span>
                </div>
                <div className={styles.locations}>
                  <div className={styles.loc}>
                    <span className={styles.locLabel}>Pickup (seller)</span>
                    <span>{job.sellerLocation}</span>
                  </div>
                  <div className={styles.loc}>
                    <span className={styles.locLabel}>Deliver to (buyer)</span>
                    <span>{job.buyerLocation}</span>
                  </div>
                </div>
                <div className={styles.progress}>
                  {STATUS_STEPS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      className={`${styles.step} ${job.status === s ? styles.stepActive : ''} ${statusOrder(s) <= statusOrder(job.status) ? styles.stepDone : ''}`}
                      onClick={() => updateDeliveryStatus(job.id, s)}
                    >
                      {s.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}

function statusOrder(s) {
  const i = STATUS_STEPS.indexOf(s)
  return i === -1 ? 0 : i
}
