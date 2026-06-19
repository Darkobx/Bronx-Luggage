import React, { useState } from "react";
import logo from "../Images/BRONX.png";
import { FaShoppingCart } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";
import { Link } from "react-router-dom";
import "../CSS/Navbar.css";

const Navbar = () => { //
  // State for search query
  const [query, setQuery] = useState("");

  const handleSearch = () => {   //handle search logic here, e.g., redirect to search results page or filter products
    console.log("Searching for:", query);
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>
        <img src={logo} alt="Bronx Logo" style={styles.image} />  {/*Logo image with styling */}
      </div>

      <ul style={styles.navLinks}>  {/*Navigation links with styling*/}
        <Link to="/" className="nav-link">
          Home
        </Link>

        <Link to="/shop" className="nav-link">
          Shop
        </Link>

        <Link to="/about" className="nav-link">
          About
        </Link>

        <Link to="/contact" className="nav-link">
          Contact Us
        </Link>
      </ul>

      {/* 🔍 Search Bar */}
      <div style={styles.searchContainer}>
        <input
          type="text"
          placeholder="Search..."
          value={query}
          onChange={(e) => setQuery(e.target.value)} // Update search query state
          onKeyDown={(e) => e.key === "Enter" && handleSearch()} // Trigger search on Enter key
          style={styles.searchInput}
        />
        <button onClick={handleSearch} style={styles.searchButton}>
          <FaSearch style={styles.scope} />
        </button>
      </div>

      <button style={styles.button}>
        <FaShoppingCart style={styles.cart} />
      </button>
    </nav>
  );
};

const styles = {
  nav: {
    backgroundColor: "#4A141B", // wine red
    color: "#dea520", // ivory
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    height: "50px",
    borderRadius: "10px 10px 10px 10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.3)"
  },


  image: {
    height: "80px",
    width: "100px",
  },

  navLinks: {
    listStyle: "none",
    display: "flex",
    fontFamily: "'Montserrat', sans-serif",
    gap: "100px", // adjusted from 190px for better layout
    margin: "0 0 0 -40px",
    fontSize: "16px",
    fontWeight: "40px",
  },


  link: {
    textDecoration: "none",
    color: "#edb532",
    fontWeight: "500",
  },

  /* 🔍 Search styles */
  searchContainer: {
    display: "flex",
    alignItems: "center",
    gap: "5px",
  },

  searchInput: {
    padding: "6px 10px",
    borderRadius: "5px",
    border: "none",
    outline: "none",
    fontFamily: "'Montserrat', sans-serif",
  },

  searchButton: {
    background: "transparent",
    border: "1px solid rgba(255,248,231,0.4)",
    color: "#FFF8E7", // ivory icon
    padding: "8px 10px",
    borderRadius: "8px",
    cursor: "pointer",
  },

  button: {
    backgroundColor: "#e1c465",
    color: "#722F37",
    border: "none",
    padding: "10px",
    borderRadius: "20%",
    cursor: "pointer",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "18px",
    transition: "0.3s ease",
    marginRight: "80px",
  },

  cart: {
    marginTop: "5px",
  },

  scope: {
    marginTop: "5px",
  }
};

export default Navbar;