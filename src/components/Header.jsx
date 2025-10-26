import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <h1 className="logo">Little Lemon 🍋</h1>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/booking">Reserve Table</Link>
      </nav>
    </header>
  );
}

export default Header;
