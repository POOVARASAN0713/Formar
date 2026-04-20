import { useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { useFormar } from '../context/FormarContext'
import styles from './Login.module.css'

export default function Login() {
  const { user, login } = useFormar()
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [mobile, setMobile] = useState('')
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [otp, setOtp] = useState('')
  const [sentOtp, setSentOtp] = useState(null)
  const [error, setError] = useState('')

  if (user) return <Navigate to="/buy" replace />

  const sendOtp = () => {
    setError('')
    if (!mobile.trim() || !email.trim()) {
      setError('Enter mobile and email.')
      return
    }
    const code = String(Math.floor(100000 + Math.random() * 900000))
    setSentOtp(code)
    setStep(2)
    setError('')
  }

  const register = () => {
    setError('')
    if (!sentOtp || otp !== sentOtp) {
      setError('Invalid OTP.')
      return
    }
    if (!name.trim()) {
      setError('Enter your name.')
      return
    }
    login({
      id: crypto.randomUUID(),
      name: name.trim(),
      email: email.trim(),
      mobile: mobile.trim(),
    })
    navigate('/buy')
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.title}>Formar</h1>
        <p className={styles.subtitle}>Buy, Sell &amp; Deliver</p>

        {step === 1 ? (
          <>
            <label className={styles.label}>Mobile number</label>
            <input
              type="tel"
              className={styles.input}
              placeholder="+1 234 567 8900"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
            />
            <label className={styles.label}>Email</label>
            <input
              type="email"
              className={styles.input}
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type="button" className={styles.btn} onClick={sendOtp}>
              Send OTP
            </button>
          </>
        ) : (
          <>
            <p className={styles.hint}>Enter the OTP below to register.</p>
            <div className={styles.otpBox}>
              <span className={styles.otpLabel}>Your OTP (demo — copy this):</span>
              <span className={styles.otpCode}>{sentOtp}</span>
            </div>
            <label className={styles.label}>OTP</label>
            <input
              type="text"
              className={styles.input}
              placeholder="6-digit code"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              maxLength={6}
            />
            <label className={styles.label}>Your name (to register)</label>
            <input
              type="text"
              className={styles.input}
              placeholder="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            {error && <p className={styles.error}>{error}</p>}
            <div className={styles.actions}>
              <button type="button" className={styles.btnSecondary} onClick={() => setStep(1)}>
                Back
              </button>
              <button type="button" className={styles.btn} onClick={register}>
                Register
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
