"use client"

import { useState, useMemo, useEffect } from "react"
import { Header } from "@/components/header"
import { ProductCard } from "@/components/product-card"
import { ProductFilters } from "@/components/product-filters"
import { Button } from "@/components/ui/button"
import { Filter, Package, ArrowRight } from "lucide-react"
import { Toaster } from "@/components/ui/toaster"
import axios from "axios"


export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [priceRange, setPriceRange] = useState([0, 5000])
  const [sortBy, setSortBy] = useState("featured")
  const [showFilters, setShowFilters] = useState(false)
  const [products, setProducts] = useState([])
  const [searchQuery, setSearchQuery] = useState("")

   const categories = [
    "All",
    "Electronics",
    "Sports",
    "Home",
    "Fashion",
  ]

  
  useEffect(() => {
    console.log("HOME PAGE RENDERED")

    axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/products`)
      .then(res => {
        console.log("API DATA:", res.data)
        setProducts(res.data)
      })
      .catch(err => console.log("API ERROR", err))
  }, [])

  const filteredAndSortedProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      const categoryMatch = selectedCategory === "All" || product.category === selectedCategory
      const priceMatch = product.price >= priceRange[0] && product.price <= priceRange[1]
      
     
      const searchMatch = searchQuery === "" || 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (product.description && product.description.toLowerCase().includes(searchQuery.toLowerCase()))
      
      return categoryMatch && priceMatch && searchMatch
    })

    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        filtered.sort((a, b) => b.price - a.price)
        break
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating)
        break
      default:
        break
    }

    return filtered
  }, [products, selectedCategory, priceRange, sortBy, searchQuery])

  return (


    
    <div className="min-h-screen bg-gradient-to-b from-muted/30 to-background">
      <Header onSearch={setSearchQuery} />

      <section className="relative bg-gradient-to-br from-white via-muted/10 to-accent/5 border-b overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,182,193,0.08),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(138,43,226,0.05),transparent_50%)]" />

        <div className="container relative mx-auto px-4 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20">
                <span className="text-xs font-semibold text-accent uppercase tracking-wider">New Collection</span>
              </div>

              <h1 className="text-5xl lg:text-7xl font-bold text-primary leading-[1.1] tracking-tight">
                Discover your favorite products
              </h1>

              <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-xl">
                Shop from our curated collection of premium products. Find exactly what you're looking for with our
                easy-to-use filters and categories.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <Button
                  size="lg"
                  onClick={() => document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-accent hover:bg-accent/90 text-white shadow-lg shadow-accent/20 h-14 px-8 text-base group"
                >
                  Start Shopping
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-14 px-8 text-base border-2 hover:bg-muted/50 bg-transparent"
                >
                  Learn More
                </Button>
              </div>

              <div className="flex flex-wrap gap-6 pt-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="h-2 w-2 rounded-full bg-accent" />
                  Free Shipping
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="h-2 w-2 rounded-full bg-accent" />
                  Easy Returns
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="h-2 w-2 rounded-full bg-accent" />
                  Secure Payment
                </div>
              </div>
            </div>

            <div className="relative h-[450px] lg:h-[600px]">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-full h-full animate-in fade-in zoom-in duration-1000">
                  <img
                    src="/3d-isometric-e-commerce-illustration-with-shopping.jpg"
                    alt="Shopping illustration"
                    className="w-full h-full object-contain drop-shadow-2xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="container mx-auto px-4 py-16" id="products-section">
        <div className="mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold text-primary mb-3 tracking-tight">
            {searchQuery ? `Search Results for "${searchQuery}"` : "Our Products"}
          </h2>
          <p className="text-lg text-muted-foreground">
            {searchQuery ? `Found ${filteredAndSortedProducts.length} products` : "Browse our complete collection of premium items"}
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <aside className={`lg:w-72 ${showFilters ? "block" : "hidden lg:block"}`}>
            <div className="sticky top-24 rounded-2xl border bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6 lg:hidden">
                <h2 className="text-xl font-semibold text-primary">Filters</h2>
                <Button variant="ghost" size="sm" onClick={() => setShowFilters(false)}>
                  Close
                </Button>
              </div>
              <ProductFilters
                categories={categories} 
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                priceRange={priceRange}
                onPriceRangeChange={setPriceRange}
                sortBy={sortBy}
                onSortByChange={setSortBy}
              />
            </div>
          </aside>

          <div className="flex-1">
            <div className="mb-8 flex items-center justify-between bg-white rounded-2xl p-4 border shadow-sm">
              <p className="text-sm font-medium text-muted-foreground">
                Showing <span className="text-primary font-semibold">{filteredAndSortedProducts.length}</span> products
              </p>
              <Button
                variant="outline"
                size="sm"
                className="lg:hidden bg-transparent"
                onClick={() => setShowFilters(!showFilters)}
              >
                <Filter className="mr-2 h-4 w-4" />
                Filters
              </Button>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3">
              {filteredAndSortedProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>

            {filteredAndSortedProducts.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-2xl border shadow-sm">
                <div className="p-4 rounded-full bg-muted/50 mb-4">
                  <Package className="h-8 w-8 text-muted-foreground" />
                </div>
                <p className="text-xl font-semibold text-foreground mb-2">
                  {searchQuery ? `No products found for "${searchQuery}"` : "No products found"}
                </p>
                <p className="text-muted-foreground">
                  {searchQuery ? "Try searching with different keywords" : "Try adjusting your filters to see more results"}
                </p>
                {searchQuery && (
                  <Button 
                    variant="outline" 
                    className="mt-4" 
                    onClick={() => setSearchQuery("")}
                  >
                    Clear Search
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </main>
      <Toaster />
    </div>
    

    
  )
}


