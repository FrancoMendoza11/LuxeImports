// components/Contact.js
import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <section id="contact" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-white">Contacto</h2>
        
        <div className="flex flex-col md:flex-row">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h3 className="text-2xl font-semibold mb-6 text-white">Información de Contacto</h3>
            <div className="mb-6">
              <h4 className="text-lg font-semibold text-gray-300">Teléfono</h4>
              <p className="text-lg text-white">📲 1171001140</p>
            </div>
            <div className="mb-6">
              <h4 className="text-lg font-semibold text-gray-300">Envíos</h4>
              <p className="text-lg text-white">A todo el país 🇦🇷</p>
            </div>
            <div className="mb-6">
              <h4 className="text-lg font-semibold text-gray-300">Redes Sociales</h4>
              <div className="flex space-x-4 mt-2">
                <a href="#" className="text-white hover:text-gray-400 transition-colors duration-300">
                  <span className="text-lg">Instagram</span>
                </a>
                <a href="#" className="text-white hover:text-gray-400 transition-colors duration-300">
                  <span className="text-lg">Facebook</span>
                </a>
              </div>
            </div>
          </div>
          
          <div className="md:w-1/2 md:pl-16">
            <h3 className="text-2xl font-semibold mb-6 text-white">Envíanos un mensaje</h3>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label htmlFor="name" className="block mb-2 text-gray-300">Nombre</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded focus:outline-none focus:border-white text-white"
                  required 
                />
              </div>
              <div className="mb-4">
                <label htmlFor="email" className="block mb-2 text-gray-300">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded focus:outline-none focus:border-white text-white"
                  required 
                />
              </div>
              <div className="mb-6">
                <label htmlFor="message" className="block mb-2 text-gray-300">Mensaje</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded focus:outline-none focus:border-white text-white"
                  required
                ></textarea>
              </div>
              <button 
                type="submit" 
                className="luxe-btn w-full text-white px-6 py-3 rounded transition-colors duration-300"
              >
                Enviar Mensaje
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;