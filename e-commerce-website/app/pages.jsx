"use client"

import { useEffect, useState } from "react"
import axios from "axios"

export default function HomePage() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    console.log("HOME PAGE RENDERED")

    axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/products`)
      .then(res => {
        console.log("API DATA:", res.data)
        setProducts(res.data)
      })
      .catch(err => console.log("API ERROR", err))
  }, [])

  return (
    <div style={{ padding: 30 }}>
      <h1>All Products</h1>

      {products.length === 0 && <p>No products found</p>}

      <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
        {products.map(p => (
          <div key={p._id} style={{ border: "1px solid #ccc", padding: 10 }}>
            <p>{p.name}</p>
            <p>₹{p.price}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
