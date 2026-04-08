import React from "react";

const products = [
  { id: 1, title: "Smartphone", price: "$25,499", img: "Images/mobile.jpg" },
  { id: 2, title: "Headphones", price: "$1,899", img: "Images/headphone.jpg" },
  { id: 3, title: "Smartwatch", price: "$999", img: "Images/smartwatch.jpg" },
  { id: 4, title: "Laptop", price: "$59,999", img: "Images/laptop.jpg" },
  { id: 5, title: "Camera", price: "$40,799", img: "Images/camera.jpg" },
  { id: 6, title: "Speaker", price: "$40,999", img: "Images/speaker.jpg" },
  { id: 7, title: "Tablet", price: "$29,999", img: "Images/taplet.jpg" },
  { id: 8, title: "Keyboard", price: "$2,999", img: "Images/keyboard.jpg" },
];

const MultiCardSection = () => {
  return (
    <div className="w-full bg-gray-100 py-12 px-4">
      <h2 className="text-3xl font-bold text-center mb-8">Eletronic Products</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {products.map((product) => (
          <div key={product.id} className="bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition duration-300 cursor-pointer">
            <img src={product.img} alt={product.title} className="w-full h-48  rounded-lg mb-4" />
            <h3 className="text-center text-lg font-semibold text-gray-800 mb-2">{product.title}</h3>
            <p className="text-center  text-gray-500 mb-3">{product.price}</p>
            <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MultiCardSection;