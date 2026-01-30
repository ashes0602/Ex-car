import React from "react";
import { Phone, Mail, MapPin, Clock, Instagram, Facebook } from "lucide-react";
import Head from "next/head";
import ContactForm from "../../component/contactform";

export const metadata = {
  title: "Contact Us - ExCars",
  description:
    "Get in touch with our experienced used car dealership today! Whether you want to buy a second hand car, explore certified pre-owned BMW, or check our Toyota used cars, our team is here to help you.",
  alternates: {
    canonical: "https://ex-cars.netlify.app/contact",
  },
};

export default function ContactPage() {
  const contactItems = [
    { Icon: MapPin, title: "Address", content: "123 Main Street\nRawalpindi, Punjab, Pakistan" },
    { Icon: Phone, title: "Phone", content: "+92 333-8349718" },
    { Icon: Mail, title: "Email", content: "excar69@gmail.com" },
    {
      Icon: Instagram,
      title: "Instagram",
      content: "@ex_car69",
      link: "https://www.instagram.com/ex_car69?igsh=eGI3NWFpNWthcWhm&utm_source=qr", // clickable link
    },
    {
      Icon: Facebook,
      title: "Facebook",
      content: "@EXcar",
      link: "https://www.facebook.com/share/1HAcEW2rBW/?mibextid=wwXIfr", // clickable link
    },
    { Icon: Clock, title: "Business Hours", content: "Mon-Fri: 9am-7pm\nSat: 10am-6pm\nSun: Closed" },
  ];

  return (
    <div className="py-16 px-4 animate-fade-in bg-gradient-to-br from-green-50 to-emerald-100 min-h-screen">
      <Head>
        <title>Contact Us - ExCars</title>
      </Head>

      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-6 text-emerald-900 animate-slide-down">
          Contact ExCars - Used Car Dealership
        </h1>

        <p className="text-xl text-center text-gray-600 mb-12 animate-slide-up">
          Get in touch with our team for inquiries about our used cars
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          {/* LEFT SIDE — CONTACT FORM */}
          <div>
            <ContactForm />
            <div className="h-64 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg mt-3 flex items-center justify-center text-white font-semibold shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
              Map Location
            </div>
          </div>

          {/* RIGHT SIDE — INFORMATION */}
          <div className="animate-slide-right">
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-all mb-6">
              <h2 className="text-2xl font-bold mb-6 text-emerald-900">Visit Our Dealership</h2>

              <div className="space-y-6">
                {contactItems.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start hover:translate-x-2 transition-transform"
                  >
                    <item.Icon className="w-6 h-6 text-green-600 mr-4 mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-green-400 mb-1">{item.title}</h3>
                      {item.link ? (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-600 hover:text-green-700 transition-colors"
                        >
                          {item.content}
                        </a>
                      ) : (
                        <p className="text-gray-600 whitespace-pre-line">{item.content}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
