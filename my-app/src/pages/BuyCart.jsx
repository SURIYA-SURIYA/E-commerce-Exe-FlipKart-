import { useLocation } from "react-router-dom";
import { useState } from "react";

function BuyCart() {
  const location = useLocation();
  const cart = location.state?.cart ?? [];

  const [paymentMethod, setPaymentMethod] = useState("COD");

  if (cart.length === 0) {
    return (
      <p className="text-center mt-10 text-lg font-semibold">
        Your cart is empty
      </p>
    );
  }

  const totalAmount = cart.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  return (
    <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">

      {/* LEFT SECTION */}
      <div className="lg:col-span-2 space-y-6">

        {/* DELIVERY ADDRESS */}
        <div className="bg-white border rounded-lg p-5 shadow">
          <h2 className="text-lg font-semibold mb-2">📍 Delivery Address</h2>
          <p className="font-medium">Surya K</p>
          <p className="text-sm text-gray-600">
            123, Main Road, Chennai, Tamil Nadu - 600001
          </p>
          <p className="text-sm text-blue-600 mt-2 cursor-pointer">
            Change address
          </p>
        </div>

        {/* CART ITEMS */}
        <div className="bg-white border rounded-lg p-5 shadow">
          <h2 className="text-lg font-semibold mb-4">🛒 Shopping Cart</h2>

          {cart.map((item) => (
            <div
              key={item.id}
              className="flex gap-4 border-b py-4 last:border-b-0"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-24 h-24 object-cover rounded"
              />

              <div className="flex-1">
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-green-600 text-sm">In stock</p>
                <p className="text-sm">Qty: {item.qty}</p>
                <p className="text-red-600 font-bold mt-2">
                  ₹{item.price * item.qty}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* PAYMENT METHOD */}
        <div className="bg-white border rounded-lg p-5 shadow">
          <h2 className="text-lg font-semibold mb-4">💳 Payment Method</h2>

          <div className="space-y-4">

            {/* COD */}
            <label className="flex gap-3 border p-4 rounded-lg cursor-pointer">
              <input
                type="radio"
                checked={paymentMethod === "COD"}
                onChange={() => setPaymentMethod("COD")}
              />
              <div>
                <p className="font-medium">Cash on Delivery</p>
                <p className="text-sm text-gray-600">
                  Pay when item is delivered
                </p>
              </div>
            </label>

            {/* DEBIT */}
            <label className="flex gap-3 border p-4 rounded-lg cursor-pointer">
              <input
                type="radio"
                checked={paymentMethod === "DEBIT"}
                onChange={() => setPaymentMethod("DEBIT")}
              />
              <div className="w-full">
                <p className="font-medium">Debit Card</p>

                {paymentMethod === "DEBIT" && (
                  <div className="grid grid-cols-2 gap-4 mt-3">
                    <input className="border p-2 rounded" placeholder="Card Number" />
                    <input className="border p-2 rounded" placeholder="Name on Card" />
                    <input className="border p-2 rounded" placeholder="MM/YY" />
                    <input className="border p-2 rounded" placeholder="CVV" />
                  </div>
                )}
              </div>
            </label>

            {/* CREDIT */}
            <label className="flex gap-3 border p-4 rounded-lg cursor-pointer">
              <input
                type="radio"
                checked={paymentMethod === "CREDIT"}
                onChange={() => setPaymentMethod("CREDIT")}
              />
              <div className="w-full">
                <p className="font-medium">Credit Card</p>

                {paymentMethod === "CREDIT" && (
                  <div className="grid grid-cols-2 gap-4 mt-3">
                    <input className="border p-2 rounded" placeholder="Card Number" />
                    <input className="border p-2 rounded" placeholder="Name on Card" />
                    <input className="border p-2 rounded" placeholder="MM/YY" />
                    <input className="border p-2 rounded" placeholder="CVV" />
                  </div>
                )}
              </div>
            </label>

            {/* UPI */}
            <label className="flex gap-3 border p-4 rounded-lg cursor-pointer">
              <input
                type="radio"
                checked={paymentMethod === "UPI"}
                onChange={() => setPaymentMethod("UPI")}
              />
              <div className="w-full">
                <p className="font-medium">UPI</p>

                {paymentMethod === "UPI" && (
                  <input
                    className="border p-2 rounded w-full mt-3"
                    placeholder="Enter UPI ID"
                  />
                )}
              </div>
            </label>

          </div>
        </div>
      </div>

      {/* ORDER SUMMARY */}
      <div className="bg-white border rounded-lg p-6 shadow h-fit">
        <h2 className="text-lg font-semibold mb-4">Order Summary</h2>

        <div className="flex justify-between mb-2">
          <span>Total</span>
          <span className="font-bold">₹{totalAmount}</span>
        </div>

        <button className="w-full bg-yellow-400 hover:bg-yellow-500 py-3 rounded-lg font-semibold">
          Place your order
        </button>
      </div>
    </div>
  );
}

export default BuyCart;
