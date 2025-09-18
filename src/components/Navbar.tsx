// src/components/Navbar.tsx
import React from 'react';
import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="bg-dark-bg/80 backdrop-blur-sm fixed top-0 left-0 right-0 z-50 border-b border-dark-card">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold gradient-text">
          PLAY GAME
        </Link>
        <div className="hidden md:flex space-x-6 items-center">
          <Link href="/" className="text-gray-300 hover:text-primary transition-colors">Home</Link>
          <Link href="/about" className="text-gray-300 hover:text-primary transition-colors">About</Link>
          <Link href="/contact" className="text-gray-300 hover:text-primary transition-colors">Contact</Link>
        </div>
        <Link href="/contact" className="bg-gradient-to-r from-primary to-secondary text-white font-semibold py-2 px-6 rounded-full hover:opacity-90 transition-opacity">
          Register
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;