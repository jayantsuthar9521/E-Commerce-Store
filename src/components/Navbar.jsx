import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BsFillCartCheckFill } from "react-icons/bs";

const Navbar = ({ cart }) => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchTerm.trim();
    if (!trimmed) return;

    navigate(`/search/${encodeURIComponent(trimmed)}`);
    setSearchTerm("");
  };

  return (
    <header className="sticky-top">
      <div className="nav-bar">
        <Link to="/" className="brand">
          E-Cart
        </Link>

        <form onSubmit={handleSubmit} className="search-bar">
          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            type="text"
            placeholder="Search Products"
            aria-label="Search Products"
          />
        </form>

        <Link to="/cart" className="cart">
          <button type="button" className="btn btn-primary position-relative">
            <BsFillCartCheckFill style={{ fontSize: "1.5rem" }} />
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
              {cart?.length || 0}
            </span>
          </button>
        </Link>
      </div>
    </header>
  );
};

export default Navbar;
