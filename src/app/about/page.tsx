// src/app/about/page.tsx
import React from 'react';

const AboutPage = () => {
  return (
    <div className="container mx-auto px-6 py-16">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
          About <span className="gradient-text">PLAY NFT</span>
        </h1>
        <p className="text-lg text-gray-400 mb-8 leading-relaxed">
          PLAY NFT is the premier digital marketplace for the world's most unique crypto collectibles and non-fungible tokens (NFTs). Our mission is to empower creators and collectors by providing a secure, transparent, and innovative platform. We believe in the future of digital ownership and are dedicated to building a vibrant community around it.
        </p>
        <div className="bg-dark-card p-8 rounded-2xl text-left">
            <h2 className="text-3xl font-bold text-white mb-4">Our Vision</h2>
            <p className="text-gray-400">
                To create a decentralized and accessible ecosystem where art and technology converge, allowing anyone to discover, collect, and trade digital assets with confidence. We strive to be at the forefront of the NFT revolution, continuously pushing the boundaries of what's possible.
            </p>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;