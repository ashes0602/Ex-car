import React from 'react';
import { Car, Shield, DollarSign, Award } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: "Home - ExCars",
  description: "Looking to buy a used car? Explore our trusted used car dealership offering second hand cars for sale, certified pre-owned BMWs, Toyota used cars, and more. Find your perfect car near you today!",
  alternates: {
    canonical: "https://ex-cars.netlify.app/",
  },
};

const HomePage = ({ setCurrentPage, cars = [] }) => (
  <div>
    <section className="bg-gradient-to-r from-emerald-800 to-green-700 text-white py-24 px-4 animate-fade-in">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-slide-down">
          Find Your Perfect Used Car at ExCars
        </h1>
        <p className="text-xl md:text-2xl mb-8 animate-slide-up">
          Quality Pre-Owned Vehicles | Certified and Affordable
        </p>
          <Link href="\inventory">
        <button 
          className="bg-green-300 text-emerald-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-green-200 transition-all transform hover:scale-110 shadow-lg animate-bounce"
        >
          Browse Our Inventory
        </button>
        </Link>
      </div>
    </section>

    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-emerald-900 animate-fade-in">
          Why Choose ExCars for Used Cars?
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { Icon: Shield, title: 'Quality Inspected', desc: '150-point inspection on every used vehicle' },
            { Icon: DollarSign, title: 'Best Prices', desc: 'Competitive pricing with no hidden fees' },
            { Icon: Award, title: 'Warranty Included', desc: 'Comprehensive warranty on certified pre-owned cars' },
            { Icon: Car, title: 'Wide Selection', desc: 'Hundreds of quality used cars in stock' }
          ].map((item, idx) => (
            <div 
              key={idx}
              className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <item.Icon className="w-16 h-16 text-green-600 mb-4 mx-auto" />
              <h3 className="text-xl font-bold mb-3 text-center">{item.title}</h3>
              <p className="text-gray-600 text-center">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-16 px-4 bg-gradient-to-b from-gray-50 to-green-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-emerald-900 animate-fade-in">
          Featured Used Cars
        </h2>
        <p className="text-center text-gray-600 mb-12">
          Browse our top picks of quality pre-owned vehicles
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {cars.slice(0, 3).map((car, idx) => (
            <div 
              key={car.id} 
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl hover:scale-105 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${idx * 150}ms` }}
            >
              <div className="h-48 bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center text-white font-bold text-lg">
                {car.image}
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{car.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{car.description}</p>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-2xl font-bold text-green-600">₨ {car.price.toLocaleString('en-PK')}</span>
                  <span className="text-gray-500">{car.mileage} miles</span>
                </div>
                <Link href="\inventory">

                <button 
                  className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors transform hover:scale-105"
                >
                  View Details
                </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link href="\inventory">
          <button 
            className="bg-emerald-900 text-white px-8 py-3 rounded-lg font-bold hover:bg-emerald-800 transition-colors transform hover:scale-105 animate-pulse"
          >
            View All Used Cars
          </button>
          </Link>
        </div>
      </div>
    </section>

    <section className="bg-gradient-to-r from-emerald-800 to-green-700 text-white py-16 px-4">
      <div className="max-w-4xl mx-auto text-center animate-fade-in">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Ready to Find Your Dream Car?
        </h2>
        <p className="text-xl mb-8">
          Visit our dealership or contact us today for expert assistance
        </p>
        <Link href="\contact">
        <button 
          
          className="bg-green-300 text-emerald-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-green-200 transition-all transform hover:scale-110"
        >
          Contact Us Today
        </button>
        </Link>
      </div>
    </section>
  </div>
);

export default HomePage;