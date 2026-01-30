"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Search, Heart, Car, Gauge, Calendar, Settings } from "lucide-react";

// Sample car data
const carsData = [
  {
    id: 1,
    title: "2020 Toyota Camry",
    description: "Excellent condition, one owner, full service history",
    price: 4500000,
    mileage: "25000",
    year: 2020,
    image: "/images/toyota-camry-2020.jpg",
    alt: "2020 Toyota Camry",
    features: ["Automatic", "Leather Seats", "Sunroof", "Navigation"],
  },
  {
    id: 2,
    title: "2019 Honda Civic",
    description: "Low mileage, excellent fuel economy, recently serviced",
    price: 3800000,
    mileage: "32000",
    year: 2019,
    image: "/images/honda-civic-2019.jpg",
    alt: "2019 Honda Civic",
    features: ["Manual", "Sport Package", "Alloy Wheels"],
  },
  {
    id: 3,
    title: "2021 Suzuki Alto",
    description: "Perfect city car, economical and reliable",
    price: 2200000,
    mileage: "18000",
    year: 2021,
    image: "/images/suzuki-alto-2021.jpg",
    alt: "2021 Suzuki Alto",
    features: ["Automatic", "AC", "Power Windows"],
  },
  {
    id: 4,
    title: "2018 Toyota Corolla",
    description: "Well maintained, accident-free, single owner",
    price: 3500000,
    mileage: "45000",
    year: 2018,
    image: "/images/toyota-corolla-2018.jpg",
    alt: "2018 Toyota Corolla",
    features: ["Automatic", "Cruise Control", "Backup Camera"],
  },
  {
    id: 5,
    title: "2020 Honda City",
    description: "Immaculate condition, low mileage, full options",
    price: 4200000,
    mileage: "22000",
    year: 2020,
    image: "/images/honda-city-2020.jpg",
    alt: "2020 Honda City",
    features: ["Automatic", "Leather Interior", "Sunroof", "Alloy Wheels"],
  },
  {
    id: 6,
    title: "2019 Suzuki Cultus",
    description: "Great first car, economical and reliable",
    price: 2000000,
    mileage: "35000",
    year: 2019,
    image: "/images/suzuki-cultus-2019.jpg",
    alt: "2019 Suzuki Cultus",
    features: ["Manual", "AC", "CD Player"],
  },
  {
    id: 7,
    title: "2019 Chevrolet Malibu",
    description: "Smooth drive, powerful engine, and excellent comfort",
    price: 4800000,
    mileage: "30000",
    year: 2019,
    image: "/images/chevrolet-malibu-2019.jpg",
    alt: "2019 Chevrolet Malibu",
    features: [
      "Automatic",
      "Touchscreen Display",
      "Cruise Control",
      "Backup Camera",
    ],
  },
  {
    id: 8,
    title: "2021 Ford F-150",
    description: "Premium truck with strong towing capacity and modern tech",
    price: 8500000,
    mileage: "15000",
    year: 2021,
    image: "/images/ford-f150-2021.jpg",
    alt: "2021 Ford F-150",
    features: [
      "4x4",
      "Automatic",
      "Navigation",
      "Leather Seats",
      "Tow Package",
    ],
  },
  {
    id: 9,
    title: "2020 Honda Accord",
    description:
      "Luxury sedan with advanced safety features and powerful performance",
    price: 5200000,
    mileage: "27000",
    year: 2020,
    image: "/images/honda-accord-2020.jpg",
    alt: "2020 Honda Accord",
    features: [
      "Automatic",
      "Adaptive Cruise Control",
      "Lane Assist",
      "Sunroof",
    ],
  },
  {
    id: 10,
    title: "2020 Jeep Wrangler",
    description: "Off-road beast with rugged capabilities and modern interior",
    price: 9200000,
    mileage: "12000",
    year: 2020,
    image: "/images/jeep-wrangler-2020.jpg",
    alt: "2020 Jeep Wrangler",
    features: ["4x4", "Removable Roof", "Automatic", "Touchscreen Display"],
  },
  {
    id: 11,
    title: "2019 Toyota Camry",
    description: "Reliable midsize sedan with excellent comfort and mileage",
    price: 4300000,
    mileage: "30000",
    year: 2019,
    image: "/images/toyota-camry-2019.jpg",
    alt: "2019 Toyota Camry",
    features: ["Automatic", "Eco Mode", "Backup Camera", "Bluetooth"],
  },
  {
    id: 12,
    title: "2018 Nissan Altima",
    description:
      "Comfortable midsize sedan with smooth ride and excellent fuel efficiency",
    price: 3300000,
    mileage: "42000",
    year: 2018,
    image: "/images/nissan-altima-2018.jpg",
    alt: "2018 Nissan Altima",
    features: ["Automatic", "Bluetooth", "Backup Camera", "Cruise Control"],
  },
];


export default function InventoryGrid() {
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useState([]);

  const filteredCars = carsData.filter((car) =>
    !searchQuery
      ? true
      : car.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        car.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleFavorite = (id) =>
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  return (
    <>
      {/* Search Bar */}
      <div className="mb-12 max-w-2xl mx-auto">
        <div><p className="text-xl text-center text-gray-600">
            Browse our complete selection of quality pre-owned vehicles
          </p>
          <p className="text-sm text-center text-gray-500 mt-2">
            {filteredCars.length} vehicles available
          </p></div>
        <div className="relative group">
            
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="search"
            placeholder="Search by make, model, or year..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-xl focus:border-green-500 focus:outline-none transition-all shadow-lg"
          />
        </div>
      </div>

      {/* Cars Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredCars.map((car) => (
          <div key={car.id} className="bg-white rounded-xl shadow-xl overflow-hidden">
            <div className="relative h-60">
              <Image src={car.image} alt={car.title} fill className="object-cover w-30 h-30" />
              <button
                onClick={() => toggleFavorite(car.id)}
                className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-lg"
              >
                <Heart className={`w-6 h-6 ${favorites.includes(car.id) ? "fill-red-500 text-red-500" : "text-gray-400"}`} />
              </button>
            </div>
            <div className="p-6">
              <h2 className="text-xl font-bold">{car.title}</h2>
              <p className="text-gray-600">{car.description}</p>
              <p className="text-green-600 font-bold mt-2">₨ {car.price.toLocaleString("en-PK")}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
