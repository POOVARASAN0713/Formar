import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useFormar } from '../context/FormarContext'
import styles from './Layout.module.css'

export default function Layout() {
  const { user, logout } = useFormar()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <NavLink to="/buy" className={styles.logo}>Formar</NavLink>
        <nav className={styles.nav}>
          <NavLink to="/buy" className={({ isActive }) => isActive ? styles.active : ''}>Buy</NavLink>
          <NavLink to="/sell" className={({ isActive }) => isActive ? styles.active : ''}>Sell</NavLink>
          <NavLink to="/delivery" className={({ isActive }) => isActive ? styles.active : ''}>Delivery</NavLink>
        </nav>
        <div className={styles.user}>
          <span className={styles.name}>{user?.name || user?.email}</span>
          <button type="button" onClick={handleLogout} className={styles.logout}>Logout</button>
        </div>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  )
}
