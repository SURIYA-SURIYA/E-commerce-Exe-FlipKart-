import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


function HomeProducts() {
  let descriptionTag = null;
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("/HomeProducts.json")
      .then((res) => res.json())
      .then((data) => setProducts(data.products))
      .catch((error) => console.error(error));
  }, []);

 
  // Handle View function
  
   const handleView = (product) => {
    // 👇 send FULL JSON object
    navigate("/HomeApplianceDetails", { state: product });
  };



  return (
    <>
      <h2 className="text-2xl font-bold mb-6 text-center">Home Products</h2>

<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 marker: mb-8">
  {products.map((product) => (
    <div
      key={product.id}
      className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition"
    >
      <div className="relative bg-gray-100 rounded-lg h-32 flex items-center justify-center mb-4">
        <img
          src={product.image}
          alt={product.name}
          className="h-24 object-contain"
        />
        {product.tag ? <span className="absolute top-3 left-3 bg-yellow-400 text-xs font-semibold px-2 py-1 rounded">{product.tag}</span> : descriptionTag }
      </div>

      <p className="font-semibold text-lg text-center">{product.name}</p>
      <p className="text-gray-600 text-center">₹{product.price}</p>

      <button onClick={() => handleView(product)} className="mt-3 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
        Add to Cart
      </button>
    </div>
  ))}
</div>
  

<hr/>

  

      
    </>
  );
}

export default HomeProducts;
