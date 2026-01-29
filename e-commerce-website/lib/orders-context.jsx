"use client"

import { createContext, useContext, useState } from "react"

const OrdersContext = createContext(undefined)

export function OrdersProvider({ children }) {
  const [orders, setOrders] = useState([])

  const addOrder = (orderData) => {
    const newOrder = {
      id: `ORD-${Date.now()}`,
      orderNumber: `#${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      date: new Date().toISOString(),
      status: "confirmed",
      items: orderData.items,
      address: orderData.address,
      paymentMethod: orderData.paymentMethod,
      totalAmount: orderData.totalAmount,
      estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString() // 7 days from now
    }
    
    setOrders(prevOrders => [newOrder, ...prevOrders])
    return newOrder
  }

  const getOrderById = (orderId) => {
    return orders.find(order => order.id === orderId)
  }

  return (
    <OrdersContext.Provider value={{ orders, addOrder, getOrderById }}>
      {children}
    </OrdersContext.Provider>
  )
}

export function useOrders() {
  const context = useContext(OrdersContext)
  if (context === undefined) {
    throw new Error("useOrders must be used within an OrdersProvider")
  }
  return context
}