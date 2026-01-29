
"use client"

import { useEffect, useState } from "react";
import axios from "axios";

export default function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/products`);
      console.log("API DATA:", res.data);
      setProducts(res.data);
    } catch (err) {
      console.log("Error fetching products", err);
    }
  };

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
      {products.length === 0 ? (
        <h3>No products found</h3>
      ) : (
        products.map((p) => (
          <div
            key={p._id}
            style={{
              border: "1px solid #ccc",
              padding: 15,
              width: 220,
              borderRadius: 10,
            }}
          >
            <img
              src={
                p.image?.startsWith("http")
                  ? p.image
                  : `${process.env.NEXT_PUBLIC_API_BASE_URL}${p.image}`
              }
              width="100%"
              height="150"
            />
            <h4>{p.name}</h4>
            <p>₹{Number(p.price)}</p>
          </div>
        ))
      )}
    </div>
  );
}


