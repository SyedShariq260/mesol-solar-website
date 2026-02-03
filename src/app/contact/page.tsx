'use client';

import { useState } from 'react';

export default function Contact() {
  const [showPopup, setShowPopup] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.currentTarget.reset();

    setShowPopup(true);

    setTimeout(() => {
      setShowPopup(false);
    }, 4000);
  };

  return (
    <div className="py-24 max-w-7xl mx-auto px-6">
      {/* Heading */}
      <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold mb-16 text-center text-transparent bg-clip-text bg-gradient-to-r from-solar-gold to-solar-green drop-shadow-lg tracking-tight">
        Contact & Locations
      </h1>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Left: Contact Form */}
        <div className="bg-white p-10 rounded-2xl shadow-xl">
          <h2 className="text-3xl font-bold mb-8 text-solar-green">Send Us a Message</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <input
              type="text"
              placeholder="Your Name"
              required
              className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-solar-green"
            />
            <input
              type="email"
              placeholder="Your Email"
              required
              className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-solar-green"
            />
            <input
              type="tel"
              placeholder="Your Phone"
              className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-solar-green"
            />
            <textarea
              placeholder="Your Message"
              rows={5}
              required
              className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-solar-green"
            />
            <button
              type="submit"
              className="w-full bg-solar-green text-white py-4 rounded-full text-xl font-bold hover:bg-green-700 transition-all shadow-lg"
            >
              Submit Message
            </button>
          </form>
        </div>

        {/* Right: Locations & Contact Info (Maps Hata Diye) */}
        <div className="space-y-12">
          {/* Head Office */}
          <div className="bg-white p-8 rounded-2xl shadow-xl">
            <h3 className="text-2xl font-bold mb-4 text-solar-gold">Head Office</h3>
            <p className="text-lg font-semibold mb-2">Mesol Solar (Mesol Pvt Ltd)</p>
            <p className="text-gray-700 mb-4">
              E1 State Avenue Sindh Industrial Trading Estate,<br />
              Karachi, Sindh, Pakistan
            </p>
            <div className="space-y-2">
              <p className="flex items-center">
                <span className="text-pink-600 mr-3 text-xl">📞</span>
                <a href="tel:+923311163765" className="hover:text-solar-green">+92 331 1163765</a>
              </p>
              <p className="flex items-center">
                <span className="text-purple-600 mr-3 text-xl">✉️</span>
                <a href="mailto:info@mesolsolar.com" className="hover:text-solar-green">info@mesolsolar.com</a>
              </p>
            </div>
          </div>

          {/* Lahore Branch */}
          <div className="bg-white p-8 rounded-2xl shadow-xl">
            <h3 className="text-2xl font-bold mb-4 text-solar-gold">Lahore Branch</h3>
            <p className="text-lg font-semibold mb-2">Mesol Solar Lahore</p>
            <p className="text-gray-700 mb-4">
              E Block Hanjarwal,<br />
              Lahore, Punjab, Pakistan
            </p>
            <div className="space-y-2">
              <p className="flex items-center">
                <span className="text-pink-600 mr-3 text-xl">📞</span>
                <a href="tel:+923311163765" className="hover:text-solar-green">+92 346 4004101</a>
              </p>
              <p className="flex items-center">
                <span className="text-purple-600 mr-3 text-xl">✉️</span>
                <a href="mailto:info@mesolsolar.com" className="hover:text-solar-green">info@mesolsolar.com</a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Success Popup */}
      {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white p-10 rounded-2xl shadow-2xl text-center max-w-md mx-4">
            <div className="text-6xl mb-6 text-solar-green">✓</div>
            <h3 className="text-2xl font-bold text-charcoal mb-4">Success!</h3>
            <p className="text-lg text-gray-700">
              Your message successfully submitted to Mesol Solar
            </p>
            <p className="text-sm text-gray-500 mt-4">We will get back to you soon.</p>
          </div>
        </div>
      )}
    </div>
  );
}


   