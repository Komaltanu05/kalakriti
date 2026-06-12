import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import Products from "./Pages/Products";
import Categories from "./Pages/Categories";
import Login from "./Pages/Login";
import SignUp from "./Pages/SignUp";
import Cart from "./Pages/Cart";
import Admin from "./Pages/Admin";
import AddProducts from "./Pages/AddProduct";
import Dashboard from "./Pages/Dashboard";
import Orders from "./Pages/Orders";
import Customers from "./Pages/Customers";

function Layout() {
  const location = useLocation();

  const hideNavbar =
    location.pathname === "/admin" ||
    location.pathname === "/dashboard" ||
    location.pathname === "/addproduct" ||
    location.pathname === "/orders" ||
    location.pathname === "/customers";

  return (
    <>
      {!hideNavbar && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product/:categoryName" element={<Products />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/login" element={<Login/>}/>
        <Route path="/signup" element={<SignUp />} />
        <Route path="/cart" element={<Cart/>}/>
        <Route path="/admin" element={<Admin />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/addproduct" element={<AddProducts />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/customers" element={<Customers />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}

export default App;