import React from "react";
import logo from "../assets/logo2.png";
function Footer() {
  return (
    <div>
      <div className="text-center">
        <div className="card-header bg-success ">
          <ul className="nav nav-tabs card-header-tabs">
            <li className="nav-item">
              <img src={logo} alt="Kalakriti" width={150} />
            </li>
            <li className="nav-item">
              <a className="nav-link text-dark" href="#">
                Top
              </a>
            </li>
          </ul>
        </div>
        <div className="card-body bg-success pb-4 fs-4">
          <h5 className="card-title fs-4">Where Creativity Meets Craftsmanship</h5>
          <p className="card-text">
            Discover unique artworks, handcrafted treasures, and timeless
            creations that celebrate the beauty of imagination.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Footer;