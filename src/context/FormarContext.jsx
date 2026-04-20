import { createContext, useContext, useState, useCallback } from 'react'

const FormarContext = createContext(null)

export function FormarProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const s = localStorage.getItem('formar_user')
      return s ? JSON.parse(s) : null
    } catch {
      return null
    }
  })
  const [products, setProducts] = useState(() => {
    try {
      const s = localStorage.getItem('formar_products')
      return s ? JSON.parse(s) : []
    } catch {
      return []
    }
  })
  const [orders, setOrders] = useState(() => {
    try {
      const s = localStorage.getItem('formar_orders')
      return s ? JSON.parse(s) : []
    } catch {
      return []
    }
  })
  const [deliveryJobs, setDeliveryJobs] = useState(() => {
    try {
      const s = localStorage.getItem('formar_delivery')
      return s ? JSON.parse(s) : []
    } catch {
      return []
    }
  })

  const persist = useCallback((key, value) => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [])

  const login = useCallback((data) => {
    setUser(data)
    persist('formar_user', data)
  }, [persist])

  const logout = useCallback(() => {
    setUser(null)
    localStorage.removeItem('formar_user')
  }, [])

  const addProduct = useCallback((product) => {
    const newProduct = {
      id: crypto.randomUUID(),
      ...product,
      sellerId: user?.id,
      sellerName: user?.name,
      createdAt: new Date().toISOString(),
    }
    setProducts((p) => {
      const next = [...p, newProduct]
      persist('formar_products', next)
      return next
    })
    return newProduct
  }, [user, persist])

  const placeOrder = useCallback((item) => {
    const order = {
      id: crypto.randomUUID(),
      ...item,
      buyerId: user?.id,
      buyerName: user?.name,
      status: 'placed',
      createdAt: new Date().toISOString(),
    }
    setOrders((o) => {
      const next = [...o, order]
      persist('formar_orders', next)
      return next
    })
    return order
  }, [user, persist])

  const addDeliveryJob = useCallback((job) => {
    const newJob = {
      id: crypto.randomUUID(),
      ...job,
      status: 'pending',
      createdAt: new Date().toISOString(),
    }
    setDeliveryJobs((d) => {
      const next = [...d, newJob]
      persist('formar_delivery', next)
      return next
    })
    return newJob
  }, [persist])

  const updateDeliveryStatus = useCallback((jobId, status) => {
    setDeliveryJobs((d) => {
      const next = d.map((j) => (j.id === jobId ? { ...j, status } : j))
      persist('formar_delivery', next)
      return next
    })
  }, [persist])

  const value = {
    user,
    login,
    logout,
    products,
    addProduct,
    orders,
    placeOrder,
    deliveryJobs,
    addDeliveryJob,
    updateDeliveryStatus,
  }

  return (
    <FormarContext.Provider value={value}>
      {children}
    </FormarContext.Provider>
  )
}

export function useFormar() {
  const ctx = useContext(FormarContext)
  if (!ctx) throw new Error('useFormar must be used within FormarProvider')
  return ctx
}
