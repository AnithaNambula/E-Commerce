
"use client"

import Image from "next/image"
import Link from "next/link"
import { Star, ShoppingCart, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/lib/cart-context"
import { useToast } from "@/hooks/use-toast"

export function ProductCard({ product }) {
  const { addToCart } = useCart()
  const { toast } = useToast()

  const handleAddToCart = () => {
    addToCart(product)
    toast({
      title: "Added to cart",
      description: `${product.name} added to cart`,
    })
  }

 
  return (
    <Card className="group overflow-hidden bg-white border-0 shadow-md hover:shadow-xl transition rounded-2xl">
      
    
      <Link href={`/products/${product._id}`}>
        <div className="relative aspect-square bg-muted/30 overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />

          {!product.inStock && (
            <Badge className="absolute top-3 right-3 bg-red-500 text-white">
              Out of Stock
            </Badge>
          )}
        </div>
      </Link>

    
      <CardContent className="p-5 space-y-2">
        
        <p className="text-xs uppercase text-muted-foreground tracking-wide">
          {product.category}
        </p>

       
        <h3 className="font-semibold text-base line-clamp-2">
          {product.name}
        </h3>

      
        {product.description && (
          <p className="text-sm text-muted-foreground line-clamp-2">
            {product.description}
          </p>
        )}

        
        <div className="flex items-center gap-1 text-sm">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`h-4 w-4 ${
                i < Math.floor(product.rating)
                  ? "fill-yellow-400 text-yellow-400"
                  : "fill-gray-300 text-gray-300"
              }`}
            />
          ))}
          <span className="ml-1 font-medium">{product.rating}</span>
          <span className="text-muted-foreground">
            ({product.reviews})
          </span>
        </div>

      
        {product.features && (
          <ul className="text-xs text-muted-foreground list-disc list-inside">
            {product.features.slice(0, 3).map((f, i) => (
              <li key={i}>{f}</li>
            ))}
          </ul>
        )}

        
        <p className="text-xl font-bold text-primary">
          ₹{product.price}
        </p>
      </CardContent>

      <CardFooter className="p-5 pt-0">
        <Button
          className="w-full bg-accent text-white"
          onClick={handleAddToCart}
          disabled={!product.inStock}
        >
          <ShoppingCart className="mr-2 h-4 w-4" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  )
}
