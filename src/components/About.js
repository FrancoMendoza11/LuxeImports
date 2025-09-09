// components/About.js
import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-black">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Sobre Nosotros</h2>
            <p className="text-lg mb-6 text-gray-300">
              En Luxe Imports nos especializamos en traer los mejores productos importados 
              directamente a tus manos. Combinamos lo último en tecnología con la elegancia 
              de fragancias exclusivas.
            </p>
            <p className="text-lg mb-8 text-gray-300">
              Fundada por @diegoomaza y @sabrischmid, nuestra misión es ofrecer productos 
              de alta calidad con estilo y confianza garantizada.
            </p>
            <div className="flex space-x-4">
              <div className="bg-gray-800 text-white px-4 py-2 rounded">Calidad</div>
              <div className="bg-gray-800 text-white px-4 py-2 rounded">Estilo</div>
              <div className="bg-gray-800 text-white px-4 py-2 rounded">Confianza</div>
            </div>
          </div>
          <div className="md:w-1/2 md:pl-16">
            <div className="relative">
              <div className="w-full h-96 bg-gray-800 rounded-lg overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80" 
                  alt="Luxe Imports" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gray-800 rounded-lg shadow-xl border border-gray-700"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;