import React from 'react';
import { Facebook, Instagram, Music } from 'lucide-react';

const Footer = () => {
  const socialLinks = [
    {
      name: 'Facebook',
      url: 'https://www.facebook.com/OdoMarieOdo/',
      icon: Facebook,
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/odo_marie',
      icon: Instagram,
    },
    {
      name: 'TikTok',
      url: 'https://www.tiktok.com/@odomarie',
      icon: Music,
    },
  ];

  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">
              <span className="text-white">ODO</span>
              <span className="text-pink-500">MARIE</span>
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Actrice, mannequin et entrepreneure ivoirienne. 
              Une nouvelle figure montante du cinéma ivoirien.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Navigation</h4>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-400 hover:text-pink-400 transition-colors">Accueil</a></li>
              <li><a href="/filmographie" className="text-gray-400 hover:text-pink-400 transition-colors">Filmographie</a></li>
              <li><a href="/biographie" className="text-gray-400 hover:text-pink-400 transition-colors">Biographie</a></li>
              <li><a href="/merch" className="text-gray-400 hover:text-pink-400 transition-colors">Boutique</a></li>
              <li><a href="/contact" className="text-gray-400 hover:text-pink-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Suivez-moi</h4>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-pink-500 transition-colors duration-300"
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2025 Odo Marie. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;