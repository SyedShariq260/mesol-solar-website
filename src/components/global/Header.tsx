
import React from 'react';
import Link from 'next/link';

const Header = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-charcoal">
          Mesol
        </Link>
        <nav>
          <ul className="flex space-x-8">
            <li>
              <Link href="/about" className="text-charcoal hover:text-solar-gold">
                About
              </Link>
            </li>
            <li>
              <Link href="/services" className="text-charcoal hover:text-solar-gold">
                Services
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-charcoal hover:text-solar-gold">
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
