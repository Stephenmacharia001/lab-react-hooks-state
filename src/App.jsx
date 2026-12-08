import { useState } from "react";
import DarkModeToggle from "./components/DarkModeToggle";
import ProductList, { sampleProducts } from "./components/ProductList";
import Cart from "./components/Cart";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("All");

  function handleToggleDarkMode() {
    setDarkMode((prevMode) => !prevMode);
  }

  function handleAddToCart(product) {
    setCart((prevCart) => [...prevCart, product]);
  }

  function handleCategoryChange(e) {
    setCategory(e.target.value);
  }

  return (
    <div className={darkMode ? "app dark-mode" : "app light-mode"}>
      <h1>Grocery Shopping App</h1>

      <DarkModeToggle
        darkMode={darkMode}
        onToggleDarkMode={handleToggleDarkMode}
      />

      <div>
        <label htmlFor="category-select">Filter by Category: </label>
        <select
          id="category-select"
          value={category}
          onChange={handleCategoryChange}
        >
          <option value="All">All</option>
          <option value="Fruits">Fruits</option>
          <option value="Dairy">Dairy</option>
          <option value="NonExistent">NonExistent</option>
        </select>
      </div>

      <ProductList
        products={sampleProducts}
        selectedCategory={category}
        onAddToCart={handleAddToCart}
      />

      <Cart cart={cart} />
    </div>
  );
}

export default App;
