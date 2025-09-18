// src/components/Footer.tsx
import React from 'react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-dark-card border-t border-gray-800">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold gradient-text mb-4">PLAY GAME</h3>
            <p className="text-gray-400">
              The world's largest digital marketplace for crypto collectibles and non-fungible tokens (GAMEs).
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Explore</h4>
            <ul className="space-y-2">
              <li><Link href="#" className="text-gray-400 hover:text-primary">Art</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-primary">Music</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-primary">Photography</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">My Account</h4>
            <ul className="space-y-2">
              <li><Link href="#" className="text-gray-400 hover:text-primary">My Profile</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-primary">My Collections</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-primary">Settings</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-gray-400 hover:text-primary">About</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-primary">Contact Us</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-primary">Careers</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-800 pt-6 text-center text-gray-500">
          <p>&copy; 2025 PLAY GAME. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;