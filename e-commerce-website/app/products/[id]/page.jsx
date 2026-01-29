

"use client"

import { useEffect, useState } from "react"
import { useParams, notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import axios from "axios"

import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { ShoppingCart, Star, ArrowLeft } from "lucide-react"

import { useCart } from "@/lib/cart-context"
import { useToast } from "@/hooks/use-toast"
import { Toaster } from "@/components/ui/toaster"

export default function ProductDetailPage() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)

  const { addToCart } = useCart()
  const { toast } = useToast()

  useEffect(() => {
    axios
      .get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(() => notFound())
  }, [id])

  if (!product) return null

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <Link href="/" className="inline-flex items-center mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Products
        </Link>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="relative aspect-square overflow-hidden rounded-lg bg-muted">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="space-y-5">
            <Badge>{product.category}</Badge>
            <h1 className="text-4xl font-bold">{product.name}</h1>

            <div className="flex items-center gap-2">
              <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
              <span>{product.rating}</span>
              <span className="text-muted-foreground">
                ({product.reviews})
              </span>
            </div>

            <p className="text-3xl font-bold">₹{product.price}</p>

            {!product.inStock && (
              <Badge variant="destructive">Out of Stock</Badge>
            )}

            <Card className="p-4">
              {product.description}
            </Card>

            <Button
              size="lg"
              onClick={() => {
                addToCart(product)
                toast({ title: "Added to cart" })
              }}
              disabled={!product.inStock}
            >
              <ShoppingCart className="mr-2 h-5 w-5" />
              Add to Cart
            </Button>
          </div>
        </div>
      </main>

      <Toaster />
    </div>
  )
}



