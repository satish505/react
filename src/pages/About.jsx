import { useEffect, useState } from "react";

export default function About() {
  const [info, setInfo] = useState("");

  useEffect(() => {
    setInfo("Welcome to  fresh food.");
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>About Us</h2>

      <p>{info}</p>

      <h3>Our Mission</h3>
      <p>
        Our mission is to provide high-quality food with the best taste and
        excellent customer service.
      </p>

      <h3>Why Choose Us?</h3>
      <ul>
        <li>Fresh Ingredients</li>
        <li>Affordable Prices</li>
        <li>Fast Delivery</li>
        <li>Customer Satisfaction</li>
      </ul>
    </div>
  );
}