import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Cart = ({ cart, setCart }) => {
  const removeItem = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
  };

  const totalPrice = cart.reduce(
    (total, item) => total + Number(item.price),
    0
  );

  const navigate = useNavigate();

  const handleCheckout = () => {
    alert("Order Placed Successfully!");
    setCart([]);
    navigate("/");
  };

  return (
    <>
      <div className="container my-5" style={{ width: "54%" }}>
        {cart.length === 0 ? (
          <div className="text-center">
            <h1>Your Cart is Empty</h1>
            <Link to="/" className="btn btn-warning">
              Continue Shopping...
            </Link>
          </div>
        ) : (
          cart.map((product) => (
            <div
              key={product.id}
              className="card mb-3 my-5"
              style={{ width: "700px" }}
            >
              <div className="row g-0">
                <div className="col-md-4">
                  <img
                    src={product.imgSrc}
                    className="img-fluid rounded-start"
                    alt="..."
                  />
                </div>

                <div className="col-md-8">
                  <div className="card-body text-center">
                    <h5 className="card-title">{product.title}</h5>
                    <p className="card-text">{product.description}</p>

                    <button className="btn btn-primary mx-3">
                      {product.price} ₹
                    </button>

                    <button className="btn btn-warning mx-2">Buy Now</button>

                    <button
                      className="btn btn-danger mx-2"
                      onClick={() => removeItem(product.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {cart.length !== 0 && (
        <div
          className="container text-center my-5"
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <h4 className="mx-4"> Total: {totalPrice} ₹ </h4>

          <button className="btn btn-warning mx-4" onClick={handleCheckout}>
            CheckOut
          </button>

          <button onClick={() => setCart([])} className="btn btn-danger">
            Clear Cart
          </button>
        </div>
      )}
    </>
  );
};

export default Cart;
