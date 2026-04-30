import "./FoodCard.css";

export default function FoodCard({ name, price, img, desc }) {
  return (
    <div className="food-card">
      <img src={img} alt={name} className="food-img" />

      <div className="food-content">
        <h3>{name}</h3>
        <p>{desc}</p>

        <div className="price">{price}</div>

        <button className="order-btn">Order Now</button>
      </div>
    </div>
  );
}