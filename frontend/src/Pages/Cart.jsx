import { useState, useEffect } from "react";
import "./Cart.css";
import { useNavigate } from "react-router-dom";

function Cart() {
    const navigate = useNavigate();
    const [cartItems, setCartItems] = useState(() => {
        const savedItems = localStorage.getItem("cartItems");
        return savedItems
            ? JSON.parse(savedItems)
            : [
                {
                    id: 1,
                    name: "Durga Maa Painting",
                    image: "/images/durgama.jpeg",
                    price: 1999,
                    quantity: 1,
                },
                {
                    id: 2,
                    name: "Lord Ganesha Art",
                    image: "/images/ganeshji2.jpeg",
                    price: 799,
                    quantity: 1,
                },
                {
                    id: 3,
                    name: "Radha Krishna Art",
                    image: "/images/radhakrishna.jpeg",
                    price: 1099,
                    quantity: 1,
                },
                {
                    id: 4,
                    name: "Snowman Art",
                    image: "/images/snowman.jpeg",
                    price: 899,
                    quantity: 1,
                },
            ];
    });

useEffect(()=>{
    const token = localStorage.getItem("token");
        if (!token) {
            navigate("/login")
        }
},[])

    useEffect(() => {
        localStorage.setItem("cartItems", JSON.stringify(cartItems));
    }, [cartItems]);

    const increaseQty = (id) => {
        setCartItems((prev) =>
            prev.map((item) =>
                item._id === id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        );
    };

    const decreaseQty = (id) => {
        setCartItems((prev) =>
            prev.map((item) =>
                item._id === id
                    ? {
                        ...item,
                        quantity: item.quantity > 1 ? item.quantity - 1 : 1,
                    }
                    : item
            )
        );
    };

    const removeItem = (id) => {
        setCartItems((prev) =>
            prev.filter((item) => item._id !== id)
        );
    };

    const placeOrder = () => {

        

        if (cartItems.length === 0) {
            alert("Cart is Empty");
            return;
        }

        alert("🎉 Order Successfully Placed!");

        setCartItems([]);
        localStorage.removeItem("cartItems");
        navigate("/categories")
    };

    // ✅ SAFE TOTAL (NaN fix)
    const totalAmount = cartItems.reduce((total, item) => {
        const price = Number(item.price) || 0;
        const qty = Number(item.quantity) || 1;
        return total + price * qty;
    }, 0);

    return (
        <div className="cartContainer">
            <div className="heading">
                <h1>Shopping Cart</h1>
                <h4 id="#Qalign">Quantity</h4>
                <h4>Individual Price</h4>
                <h4 id="#Talign">Total Price</h4>
            </div>
            {cartItems.length === 0 ? (
                <h2 className="emptyCart">🛒 Your Cart is Empty</h2>
            ) : (
                cartItems.map((item, index) => (
                    <div className="cartCard" key={item._id}>
                        <img src={item.image} alt={item.name} />

                        <div className="details">
                            <h3>{item.title}</h3>
                            <p>{item.artist}</p>
                        </div>

                        <div className="quantity button1">
                            <button onClick={() => decreaseQty(item._id)}>
                                -
                            </button>

                            <span>{item.quantity}</span>

                            <button className="quantity button2" onClick={() => increaseQty(item._id)}>
                                +
                            </button>
                        </div>

                        <h4>₹{Number(item.price) || 0}</h4>

                        <h4>
                            ₹
                            {(Number(item.price) || 0) *
                                (Number(item.quantity) || 1)}
                        </h4>

                        <button
                            className="deleteBtn"
                            onClick={() => removeItem(item._id)}
                        >
                            ❌
                        </button>
                    </div>
                ))
            )}

            <div className="bottom">
                <h2>Total: ₹ {totalAmount}</h2>

                <button className="orderBtn" onClick={placeOrder}>
                    Order Now
                </button>
            </div>
        </div>
    );
}

export default Cart;