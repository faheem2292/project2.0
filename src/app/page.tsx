// src/app/page.tsx
import React from 'react';
import Image from 'next/image'; // Placeholder for images

const HomePage = () => {
  return (
    <div className="container mx-auto px-6 py-16">
      {/* Hero Section */}
      <section className="text-center lg:text-left grid lg:grid-cols-2 items-center gap-12 mb-24">
        <div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Discover, Collect and Sell <span className="gradient-text">Dope Art</span> and GAMEs
          </h1>
          <p className="text-lg text-gray-400 mb-8">
            The world's largest digital marketplace for crypto collectibles and non-fungible tokens (GAMEs).
          </p>
          <div className="flex justify-center lg:justify-start space-x-4">
            <button className="bg-gradient-to-r from-primary to-secondary text-white font-semibold py-3 px-8 rounded-full hover:opacity-90 transition-opacity">
              Discover
            </button>
            <button className="bg-dark-card text-white font-semibold py-3 px-8 rounded-full hover:bg-gray-700 transition-colors">
              Create
            </button>
          </div>
        </div>
        <div className="hidden lg:block relative p-4 bg-dark-card rounded-2xl shadow-lg">
           {/* Placeholder for the hero image */}
           <div className="w-full h-96 bg-gradient-to-br from-primary to-secondary rounded-xl animate-pulse flex items-center justify-center">
            <Image src="/girl.png" alt="Hero Image" width={500} height={300} className="rounded-xl" />
           </div>
           <div className="absolute bottom left-11 right-11 bg-black/50 backdrop-blur-md p-4 rounded-lg flex justify-between items-center">
             <div>
                <p className="text-gray-300 text-sm">Ending In</p>
                <p className="text-white font-bold">12h 30m 30s</p>
             </div>
             <div>
                <p className="text-gray-300 text-sm">Current Bid</p>
                <p className="text-white font-bold">1.50 ETH</p>
             </div>
           </div>
        </div>
      </section>

      {/* Featured Artworks Section */}
      <section>
        <h2 className="text-4xl font-bold text-center mb-12 text-white">
          Popular This Week
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {/* Example Card */}
          {[
            "/aaa.png",
            "/bbb.png",
            "/ccc.png",
            "/ddd.png"
          ].map((img, index) => (
            <div key={index} className="bg-dark-card rounded-2xl overflow-hidden group transform hover:-translate-y-2 transition-transform duration-300 shadow-lg">
              <img src={img} alt="" />
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">Artwork Name #{index + 1}</h3>
                <img src="/girl.png" alt="Author" className="w-10 h-10 rounded-full mb-2" />
                <p className="text-gray-400 mb-4">By Artist Name</p>
                <div className="flex justify-between items-center">
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;