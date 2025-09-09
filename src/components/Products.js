// components/Products.js
import React from 'react';

const Products = () => {
  const products = [
    {
      id: 1,
      name: "iPhone 13 Pro",
      category: "Tecnología",
      image: "https://images.unsplash.com/photo-1632661674596-618e45e56c53?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      price: "$1,299"
    },
    {
      id: 2,
      name: "Chanel No. 5",
      category: "Perfume",
      image: "https://images.unsplash.com/photo-1592945403407-9de659572da9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      price: "$120"
    },
    {
      id: 3,
      name: "AirPods Pro",
      category: "Tecnología",
      image: "https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      price: "$249"
    },
    {
      id: 4,
      name: "Dior Sauvage",
      category: "Perfume",
      image: "https://images.unsplash.com/photo-1595425970377-2f8ded7c7b19?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      price: "$95"
    }
  ];

  return (
    <section id="products" className="py-20 bg-black">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-white">Productos Destacados</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <div 
              key={product.id} 
              className="product-card bg-gray-900 rounded-lg overflow-hidden transform transition-transform duration-300 hover:scale-105 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="h-64 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>
              <div className="p-6">
                <span className="text-xs text-gray-400">{product.category}</span>
                <h3 className="text-xl font-semibold mt-2 text-white">{product.name}</h3>
                <p className="text-lg font-bold mt-3 text-white">{product.price}</p>
                <button className="luxe-btn mt-4 w-full text-white py-2 rounded transition-colors duration-300">
                  Ver Detalles
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;