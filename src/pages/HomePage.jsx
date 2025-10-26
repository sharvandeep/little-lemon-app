import React from "react";
import { Link } from "react-router-dom";

function HomePage() {
  return (
    <section className="home">
      <h2>Welcome to Little Lemon Restaurant 🍋</h2>
      <p>Experience the best Mediterranean food in town.</p>
      <Link to="/booking" className="reserve-btn">
        Reserve a Table
      </Link>
    </section>
  );
}

export default HomePage;
