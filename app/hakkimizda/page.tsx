// app/hakkimizda/page.tsx
'use client';

import Image from 'next/image';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">

      {/* HERO */}
      <div
        className="relative flex items-center overflow-hidden"
        style={{ height: '600px' }}   // 🔴 height ZORUNLU
      >
        {/* Background Image */}
        <Image
          src="/images/banner1.jpg"
          alt="Furkan Galeri - Hakkımızda"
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
            Hakkımızda
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Kalite ve güvenin adresi olarak hizmetinizdeyiz
          </p>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">

          <div className="bg-gray-800 rounded-xl p-8 mb-12">
            <h2 className="text-2xl font-bold text-yellow-500 mb-4">
              Biz Kimiz?
            </h2>
            <p className="text-gray-300 mb-6">
              Şirketimiz 20 yılı aşkın süredir otomotiv sektöründe hizmet vermektedir.
              Müşteri memnuniyetini her zaman ön planda tutarak, geniş araç yelpazemizle
              siz değerli müşterilerimize hizmet vermekten gurur duyuyoruz.
            </p>

            <h2 className="text-2xl font-bold text-yellow-500 mb-4 mt-8">
              Vizyonumuz
            </h2>
            <p className="text-gray-300 mb-6">
              Sektörde öncü ve güvenilir bir marka olarak, müşterilerimize en kaliteli
              hizmeti sunmak ve onların ihtiyaçlarını en iyi şekilde karşılamaktır.
            </p>

            <h2 className="text-2xl font-bold text-yellow-500 mb-4">
              Misyonumuz
            </h2>
            <p className="text-gray-300">
              Müşterilerimize geniş araç yelpazesi, uygun fiyat politikası ve güvenilir
              satış sonrası hizmetler sunarak, araç alım-satım süreçlerinde en iyi
              deneyimi yaşatmaktır.
            </p>
          </div>

          <h2 className="text-3xl font-bold text-center mb-12">
            Ekibimiz
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Ahmet Yılmaz',
                role: 'Genel Müdür',
                bio: '20+ yıllık sektör deneyimi ile...'
              },
              {
                name: 'Mehmet Demir',
                role: 'Satış Müdürü',
                bio: '15 yıldır müşteri memnuniyeti odaklı çalışıyor...'
              },
              {
                name: 'Ayşe Kaya',
                role: 'Müşteri İlişkileri',
                bio: '10 yıldır müşterilerimizle yakından ilgileniyor...'
              }
            ].map((person, index) => (
              <div
                key={index}
                className="bg-gray-800 rounded-xl p-6 text-center"
              >
                <div
                  className="mx-auto mb-4 rounded-full bg-gray-700 flex items-center justify-center text-3xl font-bold text-yellow-500"
                  style={{ width: '128px', height: '128px' }}
                >
                  {person.name.split(' ').map(n => n[0]).join('')}
                </div>

                <h3 className="text-xl font-bold mb-1">
                  {person.name}
                </h3>
                <p className="text-yellow-500 mb-3">
                  {person.role}
                </p>
                <p className="text-gray-400">
                  {person.bio}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}
