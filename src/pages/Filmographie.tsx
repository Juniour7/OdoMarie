import React from 'react';
import { motion } from 'framer-motion';
import { Tv, Film, Video } from 'lucide-react';

const Filmographie = () => {
  const series = [
    { year: '2025', title: 'Le Piège', role: 'Maïté' },
    { year: '2022', title: 'Amitié 2.0', role: 'Alexis' },
    { year: '2021', title: 'Les Coups de la vie', role: '' },
    { year: '2019', title: 'Assinie', role: 'Myriam' },
    { year: '2019', title: 'Desrances', role: 'Odo' },
    { year: '2014', title: 'Babatchê à tout prix', role: 'Alexis' },
  ];

  const longMetrages = [
    { year: '2024', title: 'Black Tea', role: 'La sœur d\'Aya (as Odo Marie)' },
    { year: '2016', title: 'L\'interprète', role: 'Copine de Michael 1 (as Odo Marie)' },
  ];

  const courtMetrages = [
    // Add court métrages here when available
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
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const FilmCard = ({ film, index }: { film: any, index: number }) => (
    <motion.div
      className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-xl p-6 hover:border-pink-500/50 transition-all duration-300 group"
      variants={itemVariants}
      whileHover={{ scale: 1.02 }}
    >
      <div className="flex items-start justify-between mb-4">
        <span className="text-pink-400 font-bold text-lg">{film.year}</span>
        <div className="w-8 h-8 bg-pink-500/20 rounded-full flex items-center justify-center group-hover:bg-pink-500/30 transition-colors">
          <span className="text-pink-400 font-bold text-sm">{index + 1}</span>
        </div>
      </div>
      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-pink-300 transition-colors">
        {film.title}
      </h3>
      {film.role && (
        <p className="text-gray-400">
          Rôle: <span className="text-gray-300">{film.role}</span>
        </p>
      )}
    </motion.div>
  );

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
            <span className="text-white">Filmo</span>
            <span className="text-pink-500">graphie</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Découvrez mon parcours artistique à travers mes différents rôles au cinéma et à la télévision
          </p>
        </motion.div>

        {/* Séries */}
        <motion.section
          className="mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <div className="flex items-center mb-8">
            <Tv className="text-pink-500 mr-4" size={32} />
            <h2 className="text-3xl font-bold text-white">Séries</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {series.map((film, index) => (
              <FilmCard key={`${film.year}-${film.title}`} film={film} index={index} />
            ))}
          </div>
        </motion.section>

        {/* Longs-métrages */}
        <motion.section
          className="mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <div className="flex items-center mb-8">
            <Film className="text-pink-500 mr-4" size={32} />
            <h2 className="text-3xl font-bold text-white">Longs-métrages</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {longMetrages.map((film, index) => (
              <FilmCard key={`${film.year}-${film.title}`} film={film} index={index} />
            ))}
          </div>
        </motion.section>

        {/* Courts-métrages */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <div className="flex items-center mb-8">
            <Video className="text-pink-500 mr-4" size={32} />
            <h2 className="text-3xl font-bold text-white">Courts-métrages</h2>
          </div>
          {courtMetrages.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courtMetrages.map((film, index) => (
                <FilmCard key={`${film.year}-${film.title}`} film={film} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">
                Nouveaux projets à venir...
              </p>
            </div>
          )}
        </motion.section>

        {/* Call to Action */}
        <motion.div
          className="mt-20 text-center bg-gradient-to-r from-pink-500/10 to-purple-600/10 border border-pink-500/30 rounded-2xl p-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Film className="text-pink-500 mx-auto mb-6" size={48} />
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Intéressé(e) par mon Travail?
          </h2>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Découvrez comment nous pouvons collaborer sur votre prochain projet cinématographique ou publicitaire.
          </p>
          <a
            href="/contact"
            className="inline-block bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Discutons de votre Projet
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default Filmographie;