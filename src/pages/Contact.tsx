import React from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Mail, Phone, MapPin, Send, Briefcase, Users } from 'lucide-react';

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  subject: string;
  message: string;
  type: 'booking' | 'partnership' | 'general';
}

const Contact = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFormData>();

  const onSubmit = (data: ContactFormData) => {
    console.log('Contact form submission:', data);
    alert('Merci pour votre message! Nous vous répondrons dans les plus brefs délais.');
    reset();
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'Mariegondo9@gmail.com',
      href: 'mailto:Mariegondo9@gmail.com'
    },
    {
      icon: Phone,
      label: 'Téléphone',
      value: 'Disponible sur demande',
      href: '#'
    },
    {
      icon: MapPin,
      label: 'Localisation',
      value: 'Côte d\'Ivoire',
      href: '#'
    }
  ];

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
            <span className="text-white">Con</span>
            <span className="text-pink-500">tact</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Intéressé(e) par une collaboration? Contactez-moi pour vos projets de booking ou partenariats.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-500 to-purple-600 mx-auto mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">Parlons de votre projet</h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                Que ce soit pour un casting, une collaboration ou un partenariat de marque, 
                je suis toujours ouverte aux nouvelles opportunités créatives.
              </p>
            </div>

            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.label}
                  className="flex items-center space-x-4 p-4 bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl border border-gray-700 hover:border-pink-500/30 transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="w-12 h-12 bg-pink-500/20 rounded-full flex items-center justify-center">
                    <info.icon className="text-pink-400" size={20} />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">{info.label}</p>
                    <p className="text-white font-medium">{info.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Services */}
            <div className="mt-12">
              <h3 className="text-2xl font-bold text-white mb-6">Services Disponibles</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3 p-4 bg-gray-800/50 rounded-lg">
                  <Briefcase className="text-pink-400" size={20} />
                  <span className="text-gray-300">Casting & Booking</span>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-gray-800/50 rounded-lg">
                  <Users className="text-pink-400" size={20} />
                  <span className="text-gray-300">Partenariats de Marque</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-2xl p-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-white mb-6">Envoyez-moi un message</h3>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <input
                    {...register('name', { required: 'Le nom est requis' })}
                    type="text"
                    placeholder="Votre nom *"
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:border-pink-500 focus:outline-none transition-colors text-white placeholder-gray-400"
                  />
                  {errors.name && (
                    <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <input
                    {...register('email', { 
                      required: 'L\'email est requis',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Email invalide'
                      }
                    })}
                    type="email"
                    placeholder="Votre email *"
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:border-pink-500 focus:outline-none transition-colors text-white placeholder-gray-400"
                  />
                  {errors.email && (
                    <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <input
                    {...register('phone')}
                    type="tel"
                    placeholder="Votre téléphone"
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:border-pink-500 focus:outline-none transition-colors text-white placeholder-gray-400"
                  />
                </div>

                <div>
                  <input
                    {...register('company')}
                    type="text"
                    placeholder="Société/Production"
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:border-pink-500 focus:outline-none transition-colors text-white placeholder-gray-400"
                  />
                </div>
              </div>

              <div>
                <select
                  {...register('type', { required: 'Veuillez sélectionner un type de demande' })}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:border-pink-500 focus:outline-none transition-colors text-white"
                >
                  <option value="">Type de demande *</option>
                  <option value="booking">Booking / Casting</option>
                  <option value="partnership">Partenariat de Marque</option>
                  <option value="general">Demande Générale</option>
                </select>
                {errors.type && (
                  <p className="text-red-400 text-sm mt-1">{errors.type.message}</p>
                )}
              </div>

              <div>
                <input
                  {...register('subject', { required: 'Le sujet est requis' })}
                  type="text"
                  placeholder="Sujet *"
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:border-pink-500 focus:outline-none transition-colors text-white placeholder-gray-400"
                />
                {errors.subject && (
                  <p className="text-red-400 text-sm mt-1">{errors.subject.message}</p>
                )}
              </div>

              <div>
                <textarea
                  {...register('message', { required: 'Le message est requis' })}
                  rows={5}
                  placeholder="Votre message *"
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:border-pink-500 focus:outline-none transition-colors text-white placeholder-gray-400 resize-none"
                />
                {errors.message && (
                  <p className="text-red-400 text-sm mt-1">{errors.message.message}</p>
                )}
              </div>

              <motion.button
                type="submit"
                className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-semibold py-3 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Send size={20} />
                <span>Envoyer le Message</span>
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;