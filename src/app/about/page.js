import React from "react";
import { Shield, Award, Car } from "lucide-react";
import Link from "next/link";
import Head from "next/head";

// ✅ Metadata for SEO
export const metadata = {
  title: "About Us - ExCars",
  description:
    "We are a trusted used car dealer with years of experience providing second hand cars, certified pre-owned vehicles, and top-quality used cars for sale. Learn why our customers rely on us for buying and selling cars near them.",
  alternates: {
    canonical: "https://ex-cars.netlify.app/about",
  },
  };

export default function AboutPage() {
  return (
    
    <div className="py-16 px-4 animate-fade-in bg-gradient-to-br from-green-50 to-emerald-100">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-6 text-emerald-900 animate-slide-down">
          About ExCars - Your Trusted Used Car Dealer
        </h1>
        <p className="text-xl text-center text-gray-600 mb-12 animate-slide-up">
          Serving the community with quality pre-owned vehicles since 2010
        </p>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="animate-slide-left">
            <div className="h-80 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center text-white text-2xl font-bold shadow-xl hover:shadow-2xl transition-all transform hover:scale-105">
              <video
                className="h-80 w-150 rounded-lg shadow-lg mx-auto"
                controls
              >
                <source src="/video/Ex Car_ Buy, Sell.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>

          <div className="flex flex-col justify-center animate-slide-right">
            <h2 className="text-3xl font-bold mb-6 text-emerald-900">
              Our Story
            </h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              ExCars has been a leading provider of quality used cars for over a
              decade. We understand that buying a pre-owned vehicle is a
              significant investment, which is why we are committed to
              transparency, quality, and customer satisfaction.
            </p>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Every vehicle in our inventory undergoes a comprehensive 150-point
              inspection to ensure you drive away with confidence. Our certified
              technicians check everything from engine performance to safety
              features.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Visit our{" "}
              <Link
                href="/inventory"
                className="text-green-600 underline hover:text-green-800"
              >
                inventory page
              </Link>{" "}
              or{" "}
              <Link
                href="/contact"
                className="text-green-600 underline hover:text-green-800"
              >
                contact us
              </Link>{" "}
              for more information.
            </p>
          </div>
        </div>

        <section>
          <h2 className="text-3xl font-bold text-center mb-12 text-emerald-900 animate-fade-in">
            Our Core Values
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                Icon: Shield,
                title: "Quality Assurance",
                desc: "Every used car meets our strict quality standards with thorough inspections and certifications.",
              },
              {
                Icon: Award,
                title: "Customer First",
                desc: "Your satisfaction is our priority. We provide transparent pricing and exceptional service.",
              },
              {
                Icon: Car,
                title: "Wide Selection",
                desc: "From sedans to trucks, we offer diverse options to match every need and budget.",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <item.Icon className="w-12 h-12 text-green-600 mb-4" />
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
