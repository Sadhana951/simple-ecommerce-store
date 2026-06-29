import { useEffect, useState } from "react";
import axios from "axios";

function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const placeOrder = async () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const order = {
      // Dummy user id (replace with logged-in user id later)
      userId: "6862b8d00000000000000000",

      products: cart.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
      })),

      totalPrice,
    };

    try {
      await axios.post("http://localhost:5000/api/orders", order);

      alert("🎉 Order Placed Successfully!");

      localStorage.removeItem("cart");
      setCart([]);
    } catch (error) {
      console.log(error);
      alert("Failed to place order.");
    }
  };

  return (
    <div className="cart">
      <h1>Shopping Cart</h1>

      {cart.length === 0 ? (
        <h3>Your cart is empty.</h3>
      ) : (
        <>
          {cart.map((item, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                alignItems: "center",
                marginBottom: "20px",
                borderBottom: "1px solid #ccc",
                paddingBottom: "15px",
              }}
            >
              <img
                src={item.image}
                alt={item.name}
                width="120"
                style={{ marginRight: "20px", borderRadius: "8px" }}
              />

              <div>
                <h3>{item.name}</h3>
                <p>Price: ₹ {item.price}</p>
                <p>Quantity: {item.quantity}</p>
              </div>
            </div>
          ))}

          <h2>Total: ₹ {totalPrice}</h2>

          <button onClick={placeOrder}>Place Order</button>
        </>
      )}
    </div>
  );
}

export default Cart;
