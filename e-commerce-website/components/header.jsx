"use client"

import Link from "next/link"
import { ShoppingCart, User, Menu, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useCart } from "@/lib/cart-context"
import { useAuth } from "@/lib/auth-context"
import { useState } from "react"

export function Header({ onSearch }) {
  const { totalItems } = useCart()
  const { user, logout } = useAuth()
  const [searchQuery, setSearchQuery] = useState("")

  const handleSearch = (e) => {
    e.preventDefault()
    if (onSearch) {
      onSearch(searchQuery)
    }
  }

  const handleInputChange = (e) => {
    const value = e.target.value
    setSearchQuery(value)
 
    if (onSearch) {
      onSearch(value)
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between gap-4">
          <Link href="/" className="flex items-center group flex-shrink-0">
            <span className="text-2xl font-bold text-primary group-hover:text-accent transition-colors">ShopVibe</span>
          </Link>

          <div className="flex-1 max-w-md mx-4">
            <form onSubmit={handleSearch} className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={handleInputChange}
                className="pl-10 pr-4 h-10 bg-muted/30 border-muted-foreground/20 focus:bg-white transition-colors"
              />
            </form>
          </div>

          <div className="flex items-center gap-3 flex-shrink-0">
            {user ? (
              <>
                <Button variant="ghost" size="sm" asChild className="hidden sm:flex text-foreground hover:text-accent">
                  <Link href="/orders">
                    <User className="mr-2 h-4 w-4" />
                    My Orders
                  </Link>
                </Button>
                <Button variant="ghost" size="sm" onClick={logout} className="hidden sm:flex hover:text-accent">
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" size="sm" asChild className="hidden sm:flex hover:text-accent font-medium">
                  <Link href="/login">Login</Link>
                </Button>
                <Button
                  size="sm"
                  asChild
                  className="hidden sm:flex bg-accent hover:bg-accent/90 shadow-md h-10 px-6 font-semibold"
                >
                  <Link href="/register">Sign Up</Link>
                </Button>
              </>
            )}

            <Button variant="ghost" size="icon" asChild className="relative hover:bg-accent/10">
              <Link href="/cart">
                <ShoppingCart className="h-5 w-5" />
                {totalItems > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-xs font-bold text-white shadow-lg animate-in zoom-in">
                    {totalItems}
                  </span>
                )}
              </Link>
            </Button>

            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
