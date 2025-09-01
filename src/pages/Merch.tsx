import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Star, Heart } from 'lucide-react';

const Merch = () => {
  const products = [
    {
      id: 1,
      name: 'T-Shirt Signature Odo Marie',
      price: '25,000 FCFA',
      image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=500',
      category: 'Vêtements'
    },
    {
      id: 2,
      name: 'Casquette Premium',
      price: '15,000 FCFA',
      image: 'https://images.pexels.com/photos/1124465/pexels-photo-1124465.jpeg?auto=compress&cs=tinysrgb&w=500',
      category: 'Accessoires'
    },
    {
      id: 3,
      name: 'Poster Dédicacé',
      price: '10,000 FCFA',
      image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=500',
      category: 'Collectibles'
    },
    {
      id: 4,
      name: 'Sweat à Capuche',
      price: '35,000 FCFA',
      image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=500',
      category: 'Vêtements'
    },
    {
      id: 5,
      name: 'Tote Bag Exclusif',
      price: '12,000 FCFA',
      image: 'https://images.pexels.com/photos/1124465/pexels-photo-1124465.jpeg?auto=compress&cs=tinysrgb&w=500',
      category: 'Accessoires'
    },
    {
      id: 6,
      name: 'Mug Collector',
      price: '8,000 FCFA',
      image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=500',
      category: 'Collectibles'
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-white">Boutique</span>
            <span className="text-pink-500"> Officielle</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Découvrez la collection exclusive Odo Marie. Des pièces uniques pour les vrais fans.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-500 to-purple-600 mx-auto mt-6" />
        </motion.div>

        {/* Coming Soon Banner */}
        <motion.div
          className="bg-gradient-to-r from-pink-500/20 to-purple-600/20 border border-pink-500/30 rounded-2xl p-8 mb-12 text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <ShoppingBag className="text-pink-400 mx-auto mb-4" size={48} />
          <h2 className="text-2xl font-bold text-white mb-2">Boutique Bientôt Disponible</h2>
          <p className="text-gray-300">
            Notre collection exclusive sera bientôt en ligne. Restez connectés!
          </p>
        </motion.div>

        {/* Product Preview Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {products.map((product) => (
            <motion.div
              key={product.id}
              className="group cursor-pointer"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-2xl overflow-hidden hover:border-pink-500/50 transition-all duration-300">
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Heart className="text-white" size={24} />
                  </div>
                </div>
                
                <div className="p-6">
                  <span className="text-pink-400 text-sm font-medium">{product.category}</span>
                  <h3 className="text-xl font-bold text-white mt-2 mb-3 group-hover:text-pink-300 transition-colors">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-pink-400">{product.price}</span>
                    <button className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 opacity-50 cursor-not-allowed">
                      Bientôt
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Newsletter Signup */}
        <motion.div
          className="mt-20 text-center bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-2xl p-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Star className="text-pink-500 mx-auto mb-6" size={48} />
          <h2 className="text-3xl font-bold text-white mb-4">
            Soyez les Premiers Informés
          </h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Inscrivez-vous à notre newsletter pour être notifié(e) dès que la boutique sera ouverte 
            et bénéficier d'offres exclusives.
          </p>
          <button className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
            M'inscrire à la Newsletter
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Merch;