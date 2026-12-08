import React from "react";
import "./Banner.css";

function Banner() {
  return (
    <section className="banner">
      <div className="banner-content">
        <h1>
          Delicious Food,
          <br />
          Delivered <span>To You!</span>
        </h1>

        <p>
          Discover the best food from your favourite restaurants.
          Fresh, tasty and delivered right to your doorstep.
        </p>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search your favourite food..."
          />
          <button>Search</button>
        </div>
      </div>

      <div className="banner-image">
        <img
          src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=700"
          alt="Delicious pizza"
        />
      </div>
    </section>
  );
}

export default Banner;