import React from "react";
import "../styles/Home.css";
import logger from "../utils/logger";

const HERO_IMAGE = "https://i.pinimg.com/736x/57/f6/f0/57f6f010360b02da5f9363cbcccd6b61.jpg";

const CATEGORIES = [
  { id: "dairy",    label: "Dairy & Eggs",       image: "https://i.pinimg.com/1200x/0c/3b/8b/0c3b8b77b84b9e9d4b0c415913dd270e.jpg" },
  { id: "produce",  label: "Fresh Produce",       image: "https://i.pinimg.com/736x/ee/23/79/ee2379b0736239e56583adb69a76771b.jpg"  },
  { id: "meat",     label: "Meat & Seafood",      image: "https://i.pinimg.com/736x/a9/41/55/a9415505889437aff9e710bcedb9e50b.jpg"  },
  { id: "bakery",   label: "Bakery & Bread",      image: "https://i.pinimg.com/736x/89/6f/26/896f26e80db15b2c880f2c6d973ed535.jpg"  },
  { id: "frozen",   label: "Frozen Foods",        image: "https://i.pinimg.com/1200x/f7/b7/a6/f7b7a6800a5b4560ac5fbe15e9be078e.jpg" },
  { id: "beverage", label: "Beverages",           image: "https://i.pinimg.com/736x/8c/76/c3/8c76c383c8b256d0dbb62f4420e4d452.jpg"  },
  { id: "pantry",   label: "Pantry & Dry Goods",  image: "https://i.pinimg.com/1200x/dc/92/d0/dc92d0fb20db5d96868cf4590073643a.jpg" },
  { id: "snacks",   label: "Snacks",              image: "https://i.pinimg.com/736x/76/41/ec/7641ecfc59c3bd9f14402f6eef94f63a.jpg"  },
];

const Home = () => {
  const handleCategoryClick = (categoryId) => {
    logger.info(`Category selected: ${categoryId}`);
    window.location.href = `/products?category=${categoryId}`;
  };

  const handleShopAll = () => {
    logger.info("Shop All clicked");
    window.location.href = "/products";
  };

  return (
    <div className="home-container">

      <section className="hero" style={{ backgroundImage: `url(${HERO_IMAGE})` }}>
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1 className="hero-title">Sysco Shop</h1>
          <p className="hero-subtitle">
            Order what you need, anytime, anywhere —<br />
            fresh ingredients delivered straight to you.
          </p>
          <button className="hero-cta" onClick={handleShopAll}>
            Shop All Products
          </button>
        </div>
      </section>

      <section className="categories-section">
        <h2 className="section-title">Shop by Category</h2>
        <div className="categories-grid">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              className="category-card"
              onClick={() => handleCategoryClick(cat.id)}
              style={{ backgroundImage: `url(${cat.image})` }}
            >
              <div className="category-overlay" />
              <span className="category-label">{cat.label}</span>
            </button>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Home;