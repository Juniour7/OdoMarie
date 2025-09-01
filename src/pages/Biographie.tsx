import React from 'react';
import { motion } from 'framer-motion';
import { Star, Award, Heart } from 'lucide-react';

const Biographie = () => {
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
            <span className="text-white">Bio</span>
            <span className="text-pink-500">graphie</span>
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-500 to-purple-600 mx-auto" />
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/Odo M.jpg"
                  alt="Odo Marie"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full opacity-20" />
            </motion.div>

            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-white mb-6">
                Une Passion Devenue Métier
              </h2>
              
              <p className="text-gray-300 text-lg leading-relaxed">
                Odo-Marie est une actrice, mannequin et entrepreneure ivoirienne. 
                Titulaire d'un diplôme en économie et gestion, elle se tourne très tôt 
                vers ses véritables passions : la mode et le cinéma.
              </p>

              <p className="text-gray-300 text-lg leading-relaxed">
                Grâce à sa persévérance, elle parvient à transformer ces passions en métiers, 
                devenant l'une des nouvelles figures montantes du cinéma ivoirien.
              </p>

              <p className="text-gray-300 text-lg leading-relaxed">
                Parallèlement à sa carrière d'actrice, Odo-Marie est également active dans 
                le mannequinat et l'entrepreneuriat, contribuant à la valorisation de la 
                culture et du cinéma ivoirien, reconnu comme l'un des plus dynamiques 
                d'Afrique francophone.
              </p>
            </motion.div>
          </div>

          {/* Achievements */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="text-center p-8 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border border-gray-700">
              <Star className="text-pink-500 mx-auto mb-4" size={48} />
              <h3 className="text-xl font-bold text-white mb-2">Actrice</h3>
              <p className="text-gray-400">
                Figure montante du cinéma ivoirien avec de nombreux rôles marquants
              </p>
            </div>

            <div className="text-center p-8 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border border-gray-700">
              <Award className="text-pink-500 mx-auto mb-4" size={48} />
              <h3 className="text-xl font-bold text-white mb-2">Mannequin</h3>
              <p className="text-gray-400">
                Active dans le monde de la mode et du mannequinat professionnel
              </p>
            </div>

            <div className="text-center p-8 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border border-gray-700">
              <Heart className="text-pink-500 mx-auto mb-4" size={48} />
              <h3 className="text-xl font-bold text-white mb-2">Entrepreneure</h3>
              <p className="text-gray-400">
                Contribue à la valorisation de la culture ivoirienne
              </p>
            </div>
          </motion.div>
        </div>

        {/* Call to Action */}
        <motion.div
          className="mt-20 text-center bg-gradient-to-r from-pink-500/10 to-purple-600/10 border border-pink-500/30 rounded-2xl p-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Heart className="text-pink-500 mx-auto mb-6" size={48} />
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Travaillons Ensemble
          </h2>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Mon expérience et ma passion sont à votre service. Contactez-moi pour vos projets de casting ou collaborations.
          </p>
          <a
            href="/contact"
            className="inline-block bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Me Contacter
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default Biographie;