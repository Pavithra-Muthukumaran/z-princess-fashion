import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, User } from "lucide-react";
import "./Navbar.css";

const Navbar = () => {
  const [cartCount] = useState(0);
  const [dropdownOpen, setDropdownOpen] = useState(false);
   const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const toggleDropdown = () => {
    setIsDropdownOpen((prev) => !prev);
  };

  return (
    <div className="navbar">
      <h2>Z Princess Fashion</h2>

      <ul className="nav-items">
        <li><Link to="/">Home</Link></li>
         <li className="dropdown">
            <span onClick={toggleDropdown}>
              Knowledge Hub 
            </span>
            {isDropdownOpen && (
              <ul className="dropdown-menu">
                <li>
                  <Link to="/insights">Insight</Link>
                </li>
                <li>
                  <Link to="/kashmiri-saffron">Kashmiri</Link>
                </li>
              </ul>
            )}
          </li>
        <li><Link to="/why-us">Why Choose Us</Link></li>
      </ul>

      <div className="navbar-right">

        {/* Cart */}
        <div className="cart-wrapper">
          <Link to="/cart">
            <ShoppingCart size={24} className="cart" />
          </Link>

          {cartCount === 0 && (
            <span className="cart-badge">{cartCount}</span>
          )}
        </div>

        <div className="user-dropdown">
          <User
            size={24}
            className="user"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          />

          {dropdownOpen && (
            <div className="dropdown-menu">
              <Link to="/login">Login</Link>
              <Link to="/signup">Sign Up</Link>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Navbar;
