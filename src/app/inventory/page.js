// /app/inventory/page.js
import InventoryGrid from "../../component/inventorygrid";
import Head from "next/head";

export const metadata = {
  title: "Used Cars Inventory - ExCars",
  description: "Browse our extensive inventory of used cars, including Toyota Camry, Honda Civic, BMW X5, Mercedes used cars, and luxury SUVs. Buy quality second hand cars at our reputable used car dealership near you.",
  alternates: {
    canonical: "https://ex-cars.netlify.app/inventroy",
  },
};

export default function Inventroy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold text-emerald-900 text-center mb-6">
          Used Cars Inventory
        </h1>
        <InventoryGrid />
      </div>
    </div>
  );
}
