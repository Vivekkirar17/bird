import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: "1rem", background: "#333", color: "white" }}>
      <Link to="/" style={{ marginRight: "1rem", color: "white" }}>Home</Link>
      <Link to="/products" style={{ marginRight: "1rem", color: "white" }}>Products</Link>
      <Link to="/cart" style={{ color: "white" }}>Cart</Link>
    </nav>
  );
}
