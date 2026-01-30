"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CarFront } from "lucide-react";
import Image from "next/image";


const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-emerald-900 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* ===== Logo + Tagline ===== */}
         {/* <Link href="/" className="flex items-center gap-3">
          <Image
            src="/image/logo.jpg"  // <<< put your image here
            alt="ExCars Logo"
            width={20}
            height={20}
            className="rounded-md"
          />
          </Link> */}
        <Link
          href="/"
          className="flex flex-col items-center text-center hover:text-green-300 transition"
        >
          <div className="flex items-center gap-2">
            <CarFront className="w-8 h-8 text-green-400" />
            <span className="text-2xl font-bold">ExCars</span>
          </div>
          <span className="text-sm text-green-100 italic">
            Someone’s Ex is Your Next
          </span>
        </Link>

        {/* ===== Hamburger Menu (Mobile) ===== */}
        <button
          className="md:hidden text-3xl focus:outline-none"
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>

        {/* ===== Desktop Links ===== */}
        <div className="hidden md:flex space-x-8 text-lg">
          <Link href="/" className="hover:text-green-300 transition">Home</Link>
          <Link href="/inventory" className="hover:text-green-300 transition">Inventory</Link>
          <Link href="/about" className="hover:text-green-300 transition">About</Link>
          <Link href="/contact" className="hover:text-green-300 transition">Contact Us</Link>
        </div>
      </div>

      {/* ===== Mobile Dropdown Menu ===== */}
      {open && (
        <div className="md:hidden bg-emerald-900 px-6 pb-4 flex flex-col space-y-3 text-lg">
          <Link href="/" onClick={() => setOpen(false)} className="hover:text-green-300">Home</Link>
          <Link href="/inventory" onClick={() => setOpen(false)} className="hover:text-green-300">Inventory</Link>
          <Link href="/about" onClick={() => setOpen(false)} className="hover:text-green-300">About</Link>
          <Link href="/contact" onClick={() => setOpen(false)} className="hover:text-green-300">Contact Us</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
