import Image from "next/image";
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Discover Amazing Places</h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Find the best cafes, restaurants, and hangout spots in your city. 
            Join thousands of explorers finding their next favorite place.
          </p>
        </div>
      </section>
    </div>
  );
}
