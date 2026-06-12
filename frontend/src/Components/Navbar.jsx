import { Link } from "react-router-dom";
import React from "react";
import logo from "../assets/logo2.png";


function Navbar() {
  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark sticky-top"
      style={{
        background: "#0b7d5b",
        height: "100x",
      }}
    >
      

        <Link className="navbar-brand me-auto" to="/">
          <img
            src={logo}
            alt="Kalakriti Logo"
            style={{
              height: "80px",   
              width: "auto",
              objectFit: "contain",
            }}
          />
        </Link>
        <div className="container d-flex align-items-center justify-content-between">


        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>


        <div
          className="collapse navbar-collapse"
          id="navbarContent"
        >
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/" style={{ fontSize: "25px", fontWeight: "600" }}>
                Home
              </Link>

            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/categories" style={{ fontSize: "25px", fontWeight: "600" }}>
                Categories
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/login" style={{ fontSize: "25px", fontWeight: "600" }}>
                Login
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/signup" style={{ fontSize: "25px", fontWeight: "600" }}>
                SignUp
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/Cart" style={{ fontSize: "25px", fontWeight: "600" }}>
                 Cart
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/admin" style={{ fontSize: "25px", fontWeight: "600" }}>
                Admin 
              </Link>
            </li>
          </ul>


          <form className="d-flex me-3">
            <input
              className="form-control"
              type="search"
              placeholder="Search..."
            />
          </form>



<button className="btn btn-light" type="submit">
  <i className="bi bi-search"></i>
</button>
        </div>
      </div>
    </nav >
  );
}

export default Navbar;