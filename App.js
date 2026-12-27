import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";

const categories = ["All", "Beds", "Tables", "Wardrobes", "Dressers"];

const productsData = [
  { id: 1, category: "Beds", tag: "Best Seller", title: "Aura King Size Bed Frame", price: 230500, img: "bed 1.webp" },
  { id: 2, category: "Beds", tag: "Featured", title: "Plato King Size Floor Bed", price: 230500, img: "bed 2.webp" },
  { id: 3, category: "Beds", tag: "Best Seller", title: "Jack Floor Bed", price: 230500, img: "bed 3.jpg" },
  { id: 4, category: "Beds", tag: "Featured", title: "Kade Side Table", price: 230500, img: "bed 3.webp" },
  { id: 5, category: "Beds", tag: "Best Seller", title: "Plato Platform Bed", price: 230500, img: "bed 5.jpg" },
  { id: 6, category: "Tables", tag: "Best Seller", title: "Kade Coffee Table", price: 40000, img: "cff 1.webp" },
  { id: 7, category: "Tables", tag: "Featured", title: "Minimalist Round Coffee Table", price: 40000, img: "cff2.jpeg" },
  { id: 8, category: "Tables", tag: "Best Seller", title: "Modern Wooden Center Table", price: 40000, img: "cff3.jpeg" },
  { id: 9, category: "Tables", tag: "Featured", title: "Glass Top Nesting Coffee Table", price: 40000, img: "cff4.jpeg" },
  { id: 10, category: "Tables", tag: "Best Seller", title: "Nordic Oval Coffee Table", price: 40000, img: "cff5.jpeg" },
  { id: 11, category: "Wardrobes", tag: "Best Seller", title: "Open Frame Garment Rack", price: 90000, img: "wd1.jpeg" },
  { id: 12, category: "Wardrobes", tag: "Featured", title: "Classic Wooden Armoire", price: 90000, img: "wd2.jpeg" },
  { id: 13, category: "Wardrobes", tag: "Best Seller", title: "Built-in Modular Wardrobe", price: 90000, img: "wd3.jpeg" },
  { id: 14, category: "Wardrobes", tag: "Featured", title: "Modern 3-Door Closet with Mirror", price: 90000, img: "wd4.jpeg" },
  { id: 15, category: "Wardrobes", tag: "Best Seller", title: "Sliding 2-Door Wardrobe", price: 90000, img: "wd5.jpeg" },
  { id: 16, category: "Dressers", tag: "Featured", title: "Sleek Wall-Mounted Dresser", price: 45000, img: "dt1.jpeg" },
  { id: 17, category: "Dressers", tag: "Best Seller", title: "Classic Wooden Vanity Table", price: 45000, img: "dt2.jpeg" },
  { id: 18, category: "Dressers", tag: "Featured", title: "Modern Minimalist Dressing Table", price: 45000, img: "dt3.jpeg" },
  { id: 19, category: "Dressers", tag: "Best Seller", title: "Aura Vanity Mirror Dresser", price: 45000, img: "dt4.jpeg" },
  { id: 20, category: "Dressers", tag: "Featured", title: "Elena Compact Dressing Table", price: 45000, img: "dt5.jpeg" },
];

function App() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const filteredProducts = productsData.filter((item) => {
    const matchCat = selectedCategory === "All" || item.category === selectedCategory;
    const matchSearch = item.title.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, change) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + change } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="app">
      <Header
        search={search}
        setSearch={setSearch}
        totalCount={totalCount}
        onOpenCart={() => setIsCartOpen(true)}
      />
      <Navbar />
      <Hero
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        products={filteredProducts}
        onAddToCart={addToCart}
      />
      <Footer />

      {isCartOpen && (
        <div className="cart-overlay" onClick={() => setIsCartOpen(false)}>
          <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="cart-top">
              <h3>Shopping Cart ({totalCount})</h3>
              <button type="button" onClick={() => setIsCartOpen(false)}>X</button>
            </div>

            {cart.length === 0 ? (
              <p className="empty-msg">Cart khali hai.</p>
            ) : (
              cart.map((item) => (
                <div className="cart-row" key={item.id}>
                  <div>
                    <p className="cart-title">{item.title}</p>
                    <small>Rs.{item.price.toLocaleString()}</small>
                  </div>
                  <div className="qty-box">
                    <button type="button" onClick={() => updateQty(item.id, -1)}>-</button>
                    <span>{item.qty}</span>
                    <button type="button" onClick={() => updateQty(item.id, 1)}>+</button>
                  </div>
                </div>
              ))
            )}

            <div className="cart-total">
              <strong>Total: Rs.{totalPrice.toLocaleString()}</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;