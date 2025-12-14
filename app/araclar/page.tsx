// app/araclar/page.tsx
'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const vehicles = [
  {
    id: 1,
    title: 'BMW 3 Serisi',
    year: 2023,
    price: '2.500.000 TL',
    km: '15.000',
    gear: 'Otomatik',
    fuel: 'Benzin',
    image: '/images/arac2.webp'
  },
  {
    id: 2,
    title: 'Mercedes C Serisi',
    year: 2023,
    price: '2.750.000 TL',
    km: '12.500',
    gear: 'Otomatik',
    fuel: 'Dizel',
    image: '/images/arac3.webp'
  },
  {
    id: 3,
    title: 'Audi A4',
    year: 2023,
    price: '2.600.000 TL',
    km: '18.000',
    gear: 'Otomatik',
    fuel: 'Benzin',
    image: '/images/arac4.webp'
  },
];

export default function VehiclesPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredVehicles = vehicles.filter(vehicle =>
    vehicle.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vehicle.fuel.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vehicle.gear.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-900 text-white">

      {/* HERO */}
      <div
        className="relative overflow-hidden flex items-center"
        style={{ height: '600px' }}   // 🔴 height ZORUNLU
      >
        {/* Background Image */}
        <Image
          src="/images/banner1.jpg"
          alt="banner"
          fill
          priority
          sizes="100vw"
          style={{ objectFit: 'cover' }}
        />

        {/* Overlay */}
        <div
          className="absolute inset-0"
          style={{ backgroundColor: 'rgba(0,0,0,0.6)', zIndex: 1 }}
        />

        {/* Content */}
        <div
          className="container mx-auto px-4 text-center relative"
          style={{ zIndex: 2 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Araçlarımız
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Geniş araç yelpazemizde sizin için en uygun aracı bulun
          </p>
        </div>
      </div>

      {/* SEARCH */}
      <div className="bg-gray-800 py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="Araç ara..."
                className="w-full bg-gray-700 text-white rounded-lg px-4 py-3 pl-12 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <svg
                className="absolute left-4 top-3.5 h-5 w-5 text-gray-400"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* VEHICLES */}
      <div className="container mx-auto px-4 py-12">
        {filteredVehicles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredVehicles.map((vehicle) => (
              <div
                key={vehicle.id}
                className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                {/* Image */}
                <div
                  className="relative"
                  style={{ height: '224px' }}   // 🔴 h-56 = 224px
                >
                  <Image
                    src={vehicle.image}
                    alt={vehicle.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    style={{ objectFit: 'cover' }}
                  />

                  <div className="absolute top-4 right-4 bg-yellow-500 text-black text-sm font-bold px-3 py-1 rounded-full">
                    {vehicle.price}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{vehicle.title}</h3>

                  <div className="grid grid-cols-2 gap-4 text-gray-300 text-sm mb-4">
                    <div>
                      <p className="font-medium">Yıl</p>
                      <p>{vehicle.year}</p>
                    </div>
                    <div>
                      <p className="font-medium">Kilometre</p>
                      <p>{vehicle.km} km</p>
                    </div>
                    <div>
                      <p className="font-medium">Vites</p>
                      <p>{vehicle.gear}</p>
                    </div>
                    <div>
                      <p className="font-medium">Yakıt</p>
                      <p>{vehicle.fuel}</p>
                    </div>
                  </div>

                  <Link
                    href={`/arac-detay/${vehicle.id}`}
                    className="block w-full bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-2 px-4 rounded-lg text-center transition-colors"
                  >
                    İncele
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-xl text-gray-300">
              Aradığınız kriterlere uygun araç bulunamadı.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
