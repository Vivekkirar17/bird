import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={{ textAlign: "center", padding: "2rem" }}>
      {/* Banner Section */}
      <div
        style={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          color: "white",
          padding: "4rem 2rem",
          borderRadius: "12px",
          marginBottom: "2rem",
        }}
      >
        <h1 style={{ fontSize: "3rem", marginBottom: "1rem" }}>
          Welcome to My Store 🛒
        </h1>
        <p style={{ fontSize: "1.2rem" }}>
          The best place to shop amazing products at unbeatable prices.
        </p>
        <Link to="/products">
          <button
            style={{
              marginTop: "1.5rem",
              padding: "0.8rem 2rem",
              fontSize: "1rem",
              backgroundColor: "white",
              color: "#764ba2",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            🛍️ Shop Now
          </button>
        </Link>
      </div>

      {/* Featured Section */}
      <section>
        <h2 style={{ marginBottom: "1rem" }}>✨ Featured Categories</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1.5rem",
            padding: "1rem",
          }}
        >
          <div
            style={{
              border: "1px solid #ccc",
              padding: "1rem",
              borderRadius: "10px",
            }}
          >
            <h3>👕 Fashion</h3>
            <p>Trendy clothes at the best prices.</p>
          </div>
          <div
            style={{
              border: "1px solid #ccc",
              padding: "1rem",
              borderRadius: "10px",
            }}
          >
            <h3>💻 Electronics</h3>
            <p>Latest gadgets and accessories.</p>
          </div>
          <div
            style={{
              border: "1px solid #ccc",
              padding: "1rem",
              borderRadius: "10px",
            }}
          >
            <h3>🏠 Home & Living</h3>
            <p>Everything you need for your home.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
