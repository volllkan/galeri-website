'use client';

import { motion } from 'framer-motion';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import Image from 'next/image';

// Geçici araba verileri
const featuredCars = [
  {
    id: 1,
    name: 'BMW 3 Serisi',
    year: 2023,
    price: '2.500.000 TL',
    image: '/images/arac2.webp',
  },
  {
    id: 2,
    name: 'Mercedes C Serisi',
    year: 2023,
    price: '2.750.000 TL',
    image: '/images/arac3.webp',
  },
  {
    id: 3,
    name: 'Audi A4',
    year: 2023,
    price: '2.600.000 TL',
    image: '/images/arac4.webp',
  },
];

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Arkaplan Resmi */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-black/50"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent"></div>
          <div className="absolute inset-0">
            <Image
              src="/images/banner1.jpg"
              alt="Furkan Galeri - Lüks Araç Koleksiyonu"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Hero İçerik */}
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Ankara'nın En Modern <span className="text-primary">Galeri</span> Deneyimi
            </h1>
            <p className="text-lg md:text-xl text-light/80 mb-10 max-w-2xl mx-auto">
              Kalite, güven ve tasarımın buluştuğu araç platformu. Hayal ettiğiniz araca ulaşmak için doğru adrestesiniz.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a
                href="/araclar"
                className="btn-primary inline-flex items-center justify-center group"
              >
                Araçlara Göz At
                <ArrowRightIcon className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#hakkimizda"
                className="px-8 py-3 border-2 border-white/20 text-white rounded-full font-medium hover:bg-white/10 transition-colors"
              >
                Daha Fazla Bilgi
              </a>
            </div>
          </motion.div>
        </div>

        {/* Aşağı Kaydırma Oku */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="animate-bounce">
            <svg
              className="w-8 h-8 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* Popüler Araçlar */}
      <section className="py-20 bg-dark/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-white mb-4"
            >
              Öne Çıkan <span className="text-primary">Araçlar</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-light/70 max-w-2xl mx-auto"
            >
              En çok tercih edilen araçlarımızı keşfedin. Her bütçeye ve zevke uygun araçlarımızla hizmetinizdeyiz.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCars.map((car, index) => (
              <motion.div
                key={car.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white/5 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-primary/20 transition-all duration-300 hover:-translate-y-2"
              >
                <div className="h-56 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent z-10"></div>
                  <Image
                    src={car.image}
                    alt={car.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-4 left-4 z-20">
                    <span className="bg-primary text-white text-xs font-medium px-3 py-1 rounded-full">
                      {car.year} Model
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2">{car.name}</h3>
                  <div className="flex justify-between items-center">
                    <span className="text-primary text-lg font-semibold">{car.price}</span>
                    <button className="text-sm font-medium text-light/70 hover:text-primary transition-colors flex items-center">
                      Detaylar
                      <ArrowRightIcon className="w-4 h-4 ml-1" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="/araclar"
              className="inline-flex items-center text-primary font-medium hover:underline"
            >
              Tüm Araçları Görüntüle
              <ArrowRightIcon className="w-5 h-5 ml-2" />
            </a>
          </div>
        </div>
      </section>

      {/* Hakkımızda */}
      <section id="hakkimizda" className="py-20 bg-dark">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center">
            <motion.div 
              className="lg:w-1/2 mb-12 lg:mb-0 lg:pr-12"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-primary font-medium mb-4 inline-block">Hakkımızda</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Kalite ve Güvenin <span className="text-primary">Adresi</span>
              </h2>
              <p className="text-light/80 mb-6 leading-relaxed">
                Yılların deneyimi ve uzman kadromuzla, müşterilerimize en kaliteli araçları sunmaktan gurur duyuyoruz. 
                Her bütçeye uygun, güvenilir ve kaliteli araçlarımızla yanınızdayız.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <div className="bg-primary/10 p-2 rounded-lg mr-4">
                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-medium text-white">Geniş Araç Yelpazesi</h4>
                    <p className="text-sm text-light/70">Her bütçeye ve ihtiyaca uygun araç seçenekleri</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-primary/10 p-2 rounded-lg mr-4">
                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-medium text-white">Uzman Danışmanlık</h4>
                    <p className="text-sm text-light/70">Deneyimli ekibimizle doğru araç seçimi</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-primary/10 p-2 rounded-lg mr-4">
                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-medium text-white">Müşteri Memnuniyeti</h4>
                    <p className="text-sm text-light/70">Satış sonrası destek ve güvenilir hizmet</p>
                  </div>
                </div>
              </div>
              <a
                href="/hakkimizda"
                className="inline-flex items-center text-primary font-medium hover:underline"
              >
                Daha Fazla Bilgi
                <ArrowRightIcon className="w-4 h-4 ml-2" />
              </a>
            </motion.div>

            <motion.div 
              className="lg:w-1/2 relative"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-t from-dark/80 to-transparent z-10"></div>
                <div className="aspect-w-16 aspect-h-9 w-full h-[500px] relative">
                  <Image
                    src="/images/showroom.jpg"
                    alt="Dükkan fotosu gelecek"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute bottom-0 left-0 p-8 z-20">
                  <h3 className="text-2xl font-bold text-white mb-2">Modern Tesisimiz</h3>
                  <p className="text-light/80">Ankara'un en modern araç showroom'u</p>
                </div>
              </div>
              <div className="absolute -bottom-8 -right-8 bg-primary/10 backdrop-blur-md p-4 rounded-2xl w-40 h-40 flex items-center justify-center transform rotate-12">
                <div className="text-center">
                  <span className="block text-4xl font-bold text-white">10+</span>
                  <span className="text-sm text-light/80">Yıllık Deneyim</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
