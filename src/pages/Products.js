import { useState, useEffect } from "react";
import axios from "axios";

export default function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("https://fakestoreapi.com/products")
      .then(res => setProducts(res.data));
  }, []);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem", padding: "1rem" }}>
      {products.map(p => (
        <div key={p.id} style={{ border: "1px solid #ccc", padding: "1rem", borderRadius: "10px" }}>
          <img src={p.image} alt={p.title} style={{ height: "150px", objectFit: "contain" }} />
          <h3>{p.title.slice(0, 20)}...</h3>
          <p>${p.price}</p>
          <button>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}
