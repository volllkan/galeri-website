import Link from 'next/link';
import { FaWhatsapp, FaInstagram, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const socialLinks = [
    {
      name: 'WhatsApp',
      icon: <FaWhatsapp className="w-5 h-5" />,
      href: 'https://wa.me/905XXXXXXXXX',
    },
    {
      name: 'Instagram',
      icon: <FaInstagram className="w-5 h-5" />,
      href: 'https://instagram.com/galeriAnkara',
    },
    {
      name: 'Telefon',
      icon: <FaPhone className="w-5 h-5" />,
      href: 'tel:+905XXXXXXXXX',
    },
  ];

  const footerLinks = [
    {
      title: 'Hızlı Erişim',
      links: [
        { name: 'Ana Sayfa', href: '/' },
        { name: 'Araçlar', href: '/araclar' },
        { name: 'Hakkımızda', href: '/hakkimizda' },
        { name: 'İletişim', href: '/iletisim' },
      ],
    },
    {
      title: 'İletişim',
      links: [
        { 
          name: 'Ankara / Elmadağ', 
          href: 'https://maps.app.goo.gl/XXXXXXXXX',
          icon: <FaMapMarkerAlt className="inline mr-2 text-primary" />
        },
        { 
          name: 'info@galeriAnkara.com', 
          href: 'mailto:info@galeriAnkara.com',
        },
        { 
          name: '0532 123 45 67', 
          href: 'tel:+905321234567',
          icon: <FaPhone className="inline mr-2 text-primary" />
        },
      ],
    },
  ];

  return (
    <footer className="bg-dark/50 backdrop-blur-lg border-t border-white/10 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo ve Açıklama */}
          <div className="col-span-1 lg:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <span className="text-2xl font-bold bg-gradient-to-r from-primary to-yellow-400 bg-clip-text text-transparent">
                Furkan Galeri 
              </span>
            </Link>
            <p className="text-light/70 text-sm leading-relaxed mb-6">
              Ankara'un en modern araç galerisi. Kaliteli ve güvenilir araçlarla hizmetinizdeyiz.
              Müşteri memnuniyetini her zaman ön planda tutuyoruz.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-light/60 hover:text-primary transition-colors"
                  aria-label={item.name}
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Footer Linkleri */}
          {footerLinks.map((section) => (
            <div key={section.title} className="mt-6 md:mt-0">
              <h3 className="text-lg font-semibold text-light mb-4">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-light/60 hover:text-primary transition-colors text-sm flex items-center"
                    >
                      {link.icon && link.icon}
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Alt Kısım */}
        <div className="border-t border-white/10 mt-12 pt-8 text-center">
          <p className="text-sm text-light/50">
            © {currentYear} Galeri Ankara. Tüm hakları saklıdır.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
