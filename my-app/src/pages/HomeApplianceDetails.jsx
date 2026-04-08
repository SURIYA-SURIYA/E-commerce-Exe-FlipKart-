import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import Login from "./Login";
import BuyCart  from "./BuyCart";

function HomeApplianceDetails() {
  const { state } = useLocation();

  if (!state) {
    return <p>No data received</p>;
  }

  const [cart, setCart] = useState([]);

  // Add to cart function
  const addToCart = (product) => {
    const exists = cart.find((item) => item.id === product.id);

    if (exists) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    }
    
    else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

   // Remove to cart function
  const RemoveCart = (product) => {
    const exists = cart.find((item) => item.id === product.id);

    if (exists) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty - 1 }
            : item
        )
        .filter((item) => item.qty > 0) // remove if qty is 0
      );
    }
    
    else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

const Login = true; // example: change based on auth
const navigate = useNavigate();

const Buycart = () => {
  if (Login) {
        navigate("/BuyCart", { state: { cart } });

  } else {
    alert("Please login first");
    navigate("/Login");   // Go to Login page
  }
};



  return (
    <>
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Product Title */}
      <h1 className="text-2xl md:text-3xl font-semibold mb-6">
        {state.name}
      </h1>

      {/* Main Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* LEFT: Product Image */}
        <div className="flex justify-center">
          <img
            src={state.image}
            alt={state.name}
            className="w-full max-w-md h-auto object-cover rounded-lg shadow-md"
          />
        </div>

        {/* RIGHT: Product Details */}
        <div className="space-y-4">
          
          {/* Rating */}
          <div className="flex items-center gap-2">
            <span className="bg-green-600 text-white px-2 py-1 rounded text-sm">
              ⭐ {state.rating}
            </span>
            <span className="text-gray-600 text-sm">
              (Ratings & Reviews)
            </span>
          </div>

          {/* Price */}
          <p className="text-3xl font-bold text-red-600">
            ₹{state.price}
          </p>

          {/* Offer */}
          <div className="bg-green-50 border border-green-300 p-3 rounded">
            <p className="text-green-700 font-medium">
              🎉 Offer: {state.offer}
            </p>
          </div>

          {/* Description */}
          <p className="text-gray-700 leading-relaxed">
            {state.description}
          </p>

          {/* Warranty */}
          <p className="text-gray-800">
            <span className="font-semibold">Warranty:</span>{" "}
            {state.waranty}
          </p>

          {/* Buttons */}
          <div className="flex gap-4 mt-6">
            <button
              onClick={() => addToCart(state)}
              className="bg-yellow-400 hover:bg-yellow-500 text-black px-6 py-3 rounded-lg font-semibold w-full md:w-auto"
            >
              + Add to Cart
            </button>
             <button
              onClick={() => RemoveCart(state)}
              className="bg-red-600 hover:bg-red-500 text-white px-6 py-3 rounded-lg font-semibold w-full md:w-auto"
            >
             - Remove Cart
            </button>
          </div>
        </div>
      </div>

      {/* Extra Details Section */}
      <div className="mt-10 border-t pt-6">
        <h2 className="text-xl font-semibold mb-4">
          Product Information
        </h2>
        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>High quality product</li>
          <li>Fast delivery available</li>
          <li>Easy return policy</li>
          <li>Secure payment options</li>
        </ul>
      </div>
    </div>


{/* AMAZON STYLE CART SECTION */}
<div className="mt-14 bg-gray-50 border rounded-xl p-6">
  <h2 className="text-2xl font-semibold mb-6">
    Shopping Cart
  </h2>

  {cart.length === 0 ? (
    <div className="text-center py-10">
      <p className="text-lg text-gray-600">
        🛒 Your Amazon Cart is empty
      </p>
    </div>
  ) : (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

      {/* LEFT: CART ITEMS */}
      <div className="lg:col-span-2 space-y-5">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex flex-col sm:flex-row gap-4 bg-white p-4 rounded-lg shadow-sm border"
          >
            {/* IMAGE */}
            <img
              src={item.image}
              alt={item.name}
              className="w-32 h-32 object-cover rounded self-center"
            />

            {/* DETAILS */}
            <div className="flex-1">
              <h3 className="font-semibold text-lg">
                {item.name}
              </h3>

              <p className="text-sm text-green-600 mt-1">
                In stock
              </p>

              <p className="text-sm text-gray-600 mt-2">
                Eligible for FREE Delivery
              </p>

              {/* PRICE */}
              <p className="text-xl font-bold text-red-600 mt-3">
                ₹{item.price}
              </p>

              {/* QUANTITY */}
              <p className="text-sm mt-2">
                Qty: <span className="font-semibold">{item.qty}</span>
              </p>
            </div>

            {/* ITEM TOTAL */}
            <div className="text-right font-semibold text-lg">
              ₹{item.price * item.qty}
            </div>
          </div>
        ))}
      </div>

      {/* RIGHT: ORDER SUMMARY */}
      <div className="bg-white p-6 rounded-lg shadow-md border h-fit">
        <h3 className="text-lg font-semibold mb-4">
          Order Summary
        </h3>

        <div className="flex justify-between mb-2 text-gray-700">
          <span>Subtotal</span>
          <span>
            ₹
            {cart.reduce(
              (total, item) => total + item.price * item.qty,
              0
            )}
          </span>
        </div>

        <div className="flex justify-between mb-2 text-gray-700">
          <span>Delivery</span>
          <span className="text-green-600">FREE</span>
        </div>

        <hr className="my-3" />

        <div className="flex justify-between text-xl font-bold mb-4">
          <span>Total</span>
          <span>
            ₹
            {cart.reduce(
              (total, item) => total + item.price * item.qty,
              0
            )}
          </span>
        </div>

        <button onClick={Buycart} className="w-full bg-yellow-400 hover:bg-yellow-500 text-black py-3 rounded-lg font-semibold">
          Proceed to Buy
        </button>
        

      </div>
    </div>
  )}
</div>


</>



  );
}

export default HomeApplianceDetails;
