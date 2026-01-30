"use client";
import React, { useState } from "react";
import {  } from "lucide-react";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted!");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 bg-white p-6 rounded-lg shadow-lg"
    >
      <div>
        <label className="font-medium text-gray-500">Name</label>
        <input
          type="text"
          name="name"
          className="w-full p-2 border border-gray-800 text-gray-900 rounded focus:outline-none focus:border-green-600"
          value={form.name}
          onChange={handleChange}
        />
      </div>

      <div>
        <label className="font-medium text-gray-500">Email</label>
        <input
          type="email"
          name="email"
          className="w-full p-2 border border-gray-800 text-gray-900 rounded focus:outline-none focus:border-green-600"
          value={form.email}
          onChange={handleChange}
        />
      </div>

      <div>
        <label className="font-medium text-gray-500">Message</label>
        <textarea
          name="message"
          rows="4"
          className="w-full p-2 border border-gray-800 text-gray-900 rounded focus:outline-none focus:border-green-600"
          value={form.message}
          onChange={handleChange}
        />
      </div>

      <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
        Send
      </button>
      
    </form>
  );
}
