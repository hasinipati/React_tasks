import React from "react";
import "./Categories.css";

function Categories() {
  const categories = [
    { name: "Pizza", image: "🍕" },
    { name: "Burgers", image: "🍔" },
    { name: "Biryani", image: "🍛" },
    { name: "Desserts", image: "🍰" }
  ];

  return (
    <section className="categories">
      <h2>Explore Categories</h2>

      <div className="category-container">
        {categories.map((item, index) => (
          <div className="category-card" key={index}>
            <h1>{item.image}</h1>
            <h3>{item.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;