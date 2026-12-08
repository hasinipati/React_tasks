import React from "react";
import "./FoodCard.css";

function FoodCard(props) {
  return (
    <div className="food-card">
      <img src={props.image} alt={props.name} />

      <div className="food-details">
        <h3>{props.name}</h3>

        <div className="food-info">
          <span>⭐ {props.rating}</span>
          <h3>₹{props.price}</h3>
        </div>

        <button>Add to Cart</button>
      </div>
    </div>
  );
}

export default FoodCard;