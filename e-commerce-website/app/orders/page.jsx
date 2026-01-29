"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { 
  Package, 
  Truck, 
  CheckCircle, 
  Clock, 
  MapPin, 
  CreditCard, 
  Calendar,
  ArrowRight,
  ShoppingBag,
  Eye
} from "lucide-react"
import { useOrders } from "@/lib/orders-context"
import { useAuth } from "@/lib/auth-context"
import { Toaster } from "@/components/ui/toaster"

export default function OrdersPage() {
  const { orders } = useOrders()
  const { user } = useAuth()
  const [selectedOrder, setSelectedOrder] = useState(null)

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <Header />
        <main className="container mx-auto px-4 py-16">
          <div className="text-center text-white">
            <Package className="h-16 w-16 mx-auto mb-4 opacity-50" />
            <h1 className="text-2xl font-bold mb-4">Please Login</h1>
            <p className="text-slate-300 mb-6">You need to be logged in to view your orders</p>
            <Button asChild className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
              <Link href="/login">Login</Link>
            </Button>
          </div>
        </main>
      </div>
    )
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case "confirmed":
        return <CheckCircle className="h-4 w-4 text-green-400" />
      case "processing":
        return <Clock className="h-4 w-4 text-yellow-400" />
      case "shipped":
        return <Truck className="h-4 w-4 text-blue-400" />
      case "delivered":
        return <Package className="h-4 w-4 text-green-400" />
      default:
        return <Clock className="h-4 w-4 text-gray-400" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "confirmed":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      case "processing":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      case "shipped":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30"
      case "delivered":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30"
    }
  }

  if (orders.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <Header />
        <main className="container mx-auto px-4 py-16">
          <div className="text-center">
            <div className="relative mb-8">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 blur-3xl rounded-full"></div>
              <ShoppingBag className="relative h-24 w-24 mx-auto text-purple-400" />
            </div>
            <h1 className="text-4xl font-bold text-white mb-4">No Orders Yet</h1>
            <p className="text-slate-300 text-lg mb-8">Start shopping to see your orders here!</p>
            <Button asChild className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-3 text-lg">
              <Link href="/">
                Start Shopping
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            My Orders
          </h1>
          <p className="text-slate-300">Track and manage your orders</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {orders.map((order) => (
            <Card key={order.id} className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm hover:bg-slate-800/70 transition-all duration-300 group">
              <div className="p-6">
               
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-white text-lg">{order.orderNumber}</h3>
                    <p className="text-slate-400 text-sm flex items-center">
                      <Calendar className="h-3 w-3 mr-1" />
                      {new Date(order.date).toLocaleDateString()}
                    </p>
                  </div>
                  <Badge className={`${getStatusColor(order.status)} border`}>
                    <span className="flex items-center gap-1">
                      {getStatusIcon(order.status)}
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </Badge>
                </div>

                
                <div className="mb-4">
                  <div className="flex -space-x-2 mb-2">
                    {order.items.slice(0, 3).map((item, index) => (
                      <div key={index} className="relative h-10 w-10 rounded-lg overflow-hidden border-2 border-slate-700 bg-slate-700">
                        <Image 
                          src={item.image || "/placeholder.svg"} 
                          alt={item.name} 
                          fill 
                          className="object-cover"
                        />
                      </div>
                    ))}
                    {order.items.length > 3 && (
                      <div className="h-10 w-10 rounded-lg bg-slate-700 border-2 border-slate-600 flex items-center justify-center">
                        <span className="text-xs text-slate-300 font-medium">+{order.items.length - 3}</span>
                      </div>
                    )}
                  </div>
                  <p className="text-slate-300 text-sm">
                    {order.items.length} item{order.items.length > 1 ? 's' : ''}
                  </p>
                </div>

                <Separator className="bg-slate-700/50 mb-4" />

               
                <div className="space-y-3 mb-4">
                  <div className="flex items-center text-sm">
                    <MapPin className="h-4 w-4 text-purple-400 mr-2 flex-shrink-0" />
                    <span className="text-slate-300 truncate">
                      {order.address.city}, {order.address.state}
                    </span>
                  </div>
                  
                  <div className="flex items-center text-sm">
                    <CreditCard className="h-4 w-4 text-purple-400 mr-2 flex-shrink-0" />
                    <span className="text-slate-300">
                      {order.paymentMethod === 'upi' ? 'UPI Payment' : 
                       order.paymentMethod === 'card' ? 'Card Payment' : 'Net Banking'}
                    </span>
                  </div>

                  <div className="flex items-center text-sm">
                    <Truck className="h-4 w-4 text-purple-400 mr-2 flex-shrink-0" />
                    <span className="text-slate-300">
                      Delivery by {new Date(order.estimatedDelivery).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <Separator className="bg-slate-700/50 mb-4" />

               
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm">Total Amount</p>
                    <p className="text-white font-bold text-lg">₹{order.totalAmount.toFixed(2)}</p>
                  </div>
                  
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setSelectedOrder(order)}
                    className="border-purple-500/50 text-purple-400 hover:bg-purple-500/10 hover:border-purple-400 group-hover:border-purple-400 transition-colors"
                  >
                    <Eye className="h-4 w-4 mr-1" />
                    View Details
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        
        {selectedOrder && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <Card className="bg-slate-800 border-slate-700 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-white">{selectedOrder.orderNumber}</h2>
                    <p className="text-slate-400">Order Details</p>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => setSelectedOrder(null)}
                    className="text-slate-400 hover:text-white"
                  >
                    ✕
                  </Button>
                </div>

               
                <div className="mb-6">
                  <Badge className={`${getStatusColor(selectedOrder.status)} border text-base px-3 py-1`}>
                    <span className="flex items-center gap-2">
                      {getStatusIcon(selectedOrder.status)}
                      {selectedOrder.status.charAt(0).toUpperCase() + selectedOrder.status.slice(1)}
                    </span>
                  </Badge>
                </div>

               
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Items Ordered</h3>
                  <div className="space-y-4">
                    {selectedOrder.items.map((item, index) => (
                      <div key={index} className="flex gap-4 p-4 bg-slate-700/30 rounded-lg">
                        <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-slate-700">
                          <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-white">{item.name}</h4>
                          <p className="text-slate-400 text-sm">{item.category}</p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-slate-300 text-sm">Qty: {item.quantity}</span>
                            <span className="text-white font-medium">₹{(item.price * item.quantity).toFixed(2)}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator className="bg-slate-700/50 mb-6" />

               
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-white mb-3">Delivery Address</h3>
                  <div className="bg-slate-700/30 p-4 rounded-lg">
                    <p className="text-white font-medium">{selectedOrder.address.fullName}</p>
                    <p className="text-slate-300">{selectedOrder.address.addressLine1}</p>
                    {selectedOrder.address.addressLine2 && (
                      <p className="text-slate-300">{selectedOrder.address.addressLine2}</p>
                    )}
                    <p className="text-slate-300">
                      {selectedOrder.address.city}, {selectedOrder.address.state} - {selectedOrder.address.pincode}
                    </p>
                    <p className="text-slate-300">Phone: {selectedOrder.address.phone}</p>
                  </div>
                </div>

               
                <div className="bg-slate-700/30 p-4 rounded-lg">
                  <h3 className="text-lg font-semibold text-white mb-3">Order Summary</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between text-slate-300">
                      <span>Subtotal</span>
                      <span>₹{(selectedOrder.totalAmount / 1.1).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>Tax</span>
                      <span>₹{(selectedOrder.totalAmount * 0.1 / 1.1).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>Shipping</span>
                      <span>Free</span>
                    </div>
                    <Separator className="bg-slate-600/50" />
                    <div className="flex justify-between text-white font-bold text-lg">
                      <span>Total</span>
                      <span>₹{selectedOrder.totalAmount.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}
      </main>
      <Toaster />
    </div>
  )
}