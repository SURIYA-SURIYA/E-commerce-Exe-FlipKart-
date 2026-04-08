function Cart({ cart }) {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Cart</h2>

      {cart.length === 0 ? (
        <p className="text-gray-500">Your cart is empty</p>
      ) : (
        <div className="space-y-3">
          {cart.map(item => (
            <div
              key={item.id}
              className="flex justify-between border p-3 rounded"
            >
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-gray-500">
                  Qty: {item.qty}
                </p>
              </div>

              <p className="font-semibold">
                ₹{item.price * item.qty}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Cart;
