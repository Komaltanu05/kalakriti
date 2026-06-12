import { Link } from "react-router-dom";
import logo from "../assets/logo2.png";


function Sidebar() {
  return (
    <div
      style={{
        width: "250px",
        minHeight: "100vh",
        background: "#0b7d5b",
        color: "white",
        padding: "20px",
      }}
    >
      <img
        src={logo}
        alt="Kalakriti Logo"
        style={{
          width: "180px",
          height: "auto",
          objectFit: "contain",
          display: "block",
          margin: "0 auto 20px auto"
        }}
      />

      <ul className="list-unstyled">
        <li className="mb-3">
          <Link to="/admin" className="text-white text-decoration-none"
          style={{ fontSize: "18px", fontWeight: "500" }}>
            Dashboard
          </Link>
        </li>

        <li className="mb-3">
          <Link to="/products" className="text-white text-decoration-none"
          style={{ fontSize: "18px", fontWeight: "500" }}>
            Products
          </Link>
        </li>

        <li className="mb-3">
          <Link to="/addproduct" className="text-white text-decoration-none"
          style={{ fontSize: "18px", fontWeight: "500" }}>
            Add Products
          </Link>
        </li>

        <li className="mb-3">
          <Link to="/orders" className="text-white text-decoration-none"
          style={{ fontSize: "18px", fontWeight: "500" }}>
            Orders
          </Link>
        </li>

        <li className="mb-3">
          <Link to="/customers" className="text-white text-decoration-none"
          style={{ fontSize: "18px", fontWeight: "500" }}>
            Customers
          </Link>
        </li>

        <li className="mb-3">
          <Link to="/categories" className="text-white text-decoration-none"
          style={{ fontSize: "18px", fontWeight: "500" }}>
            Categories
          </Link>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;