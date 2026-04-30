import "./Menu.css";

export default function Veg() {
  const items = [
    {
      name: "Paneer Butter Masala",
      price: "₹250",
      img: "https://source.unsplash.com/400x300/?paneer"
    },
    {
      name: "Veg Biryani",
      price: "₹180",
      img: "https://source.unsplash.com/400x300/?veg-biryani"
    },
    {
      name: "Dal Tadka",
      price: "₹150",
      img: "https://source.unsplash.com/400x300/?dal"
    }
  ];

  return (
    <div className="menu-container">
      <h2 className="section-title">🥗 Veg Menu</h2>

      <div className="card-grid">
        {items.map((item, index) => (
          <div className="food-card" key={index}>
            <img src={item.img} alt={item.name} className="food-img" />

            <div className="food-content">
              <h3>{item.name}</h3>
              <p>Fresh and healthy vegetarian dish.</p>

              <div className="price">{item.price}</div>
              <div className="rating">⭐⭐⭐⭐☆</div>

              <button className="order-btn">Order Now</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}