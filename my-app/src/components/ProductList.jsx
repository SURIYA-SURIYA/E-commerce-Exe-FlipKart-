function ProductList({ products, addToCart }) {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Products</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {products.map(product => (
          <div key={product.id} className="border p-4 rounded">
            <h3 className="font-medium">{product.name}</h3>
            <p className="text-gray-600">₹{product.price}</p>

            <button
              onClick={() => addToCart(product)}
              className="mt-2 bg-blue-600 text-white px-4 py-1 rounded"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
