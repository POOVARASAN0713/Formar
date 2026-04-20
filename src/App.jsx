import { Routes, Route, Navigate } from 'react-router-dom'
import { useFormar } from './context/FormarContext'
import Layout from './components/Layout'
import Login from './pages/Login'
import Buy from './pages/Buy'
import Sell from './pages/Sell'
import Delivery from './pages/Delivery'

function ProtectedRoute({ children }) {
  const { user } = useFormar()
  if (!user) return <Navigate to="/login" replace />
  return children
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to="/buy" replace />} />
        <Route path="buy" element={<ProtectedRoute><Buy /></ProtectedRoute>} />
        <Route path="sell" element={<ProtectedRoute><Sell /></ProtectedRoute>} />
        <Route path="delivery" element={<ProtectedRoute><Delivery /></ProtectedRoute>} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
