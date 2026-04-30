import "./Menu.css";

export default function NonVeg() {
  const items = [
    {
      name: "Chicken Biryani",
      price: "₹280",
      img: "https://source.unsplash.com/400x300/?chicken-biryani"
    },
    {
      name: "Mutton Curry",
      price: "₹350",
      img: "https://source.unsplash.com/400x300/?mutton"
    },
    {
      name: "Fish Fry",
      price: "₹300",
      img: "https://source.unsplash.com/400x300/?fish-fry"
    }
  ];

  return (
    <div className="menu-container">
      <h2 className="section-title">🍗 Non-Veg Menu</h2>

      <div className="card-grid">
        {items.map((item, index) => (
          <div className="food-card" key={index}>
            <img src={item.img} alt={item.name} className="food-img" />

            <div className="food-content">
              <h3>{item.name}</h3>
              <p>Rich and flavorful non-veg special.</p>

              <div className="price">{item.price}</div>
              <div className="rating">⭐⭐⭐⭐⭐</div>

              <button className="order-btn">Order Now</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}