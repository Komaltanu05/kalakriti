import "./product.css";
import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function ProductPage() {
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
    loadCart();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products");
      setProducts(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const loadCart = () => {
    const saved =
      JSON.parse(localStorage.getItem("cartItems")) || [];
    setCartItems(saved);
  };

  const addToCart = (product) => {
    const saved =
      JSON.parse(localStorage.getItem("cartItems")) || [];

    const exists = saved.find((item) => item._id === product._id);

    let updatedCart;

    if (exists) {
      updatedCart = saved.map((item) =>
        item._id === product._id
          ? { ...item, quantity: (item.quantity || 1) + 1 }
          : item
      );
    } else {
      updatedCart = [...saved, { ...product, quantity: 1 }];
    }

    setCartItems(updatedCart);
    localStorage.setItem("cartItems", JSON.stringify(updatedCart));

    alert("Added to Cart");
  };

  const goToCart = () => {
    navigate("/cart");
  };

  const isInCart = (id) => {
    return cartItems.some((item) => item._id === id);
  };

  return (
    <div className="product-container py-5">
      <h1 className="text-center mb-5">
        Our Collection
      </h1>

      <div className="row">
        {products.map((product) => (
          <div className="col-md-3 mb-4" key={product._id}>
            <div className="card shadow h-100">

              <img
                src={product.image}
                className="card-img-top"
                alt={product.title}
                style={{
                  height: "250px",
                  objectFit: "cover",
                }}
              />

              <div className="card-body d-flex flex-column">

                <h5 className="card-title">
                  {product.title}
                </h5>

                <p className="text-muted mb-2">
                  Artist: {product.artist}
                </p>

                <h6 className="mb-3">
                  ₹{product.price}
                </h6>

                {/* 🔥 BUTTON LOGIC FIX */}
                {isInCart(product._id) ? (
                  <button
                    className="btn btn-success mt-auto"
                    onClick={goToCart}
                  >
                    Go To Cart 🛒
                  </button>
                ) : (
                  <button
                    className="btn btn-primary mt-auto"
                    onClick={() => addToCart(product)}
                  >
                    Add To Cart
                  </button>
                )}

              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductPage;