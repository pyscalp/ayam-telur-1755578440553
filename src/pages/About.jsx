import React from 'react'
import { motion } from 'framer-motion'
import SectionHeader from '../components/SectionHeader'
import { Star, Users, Check } from 'lucide-react'

function About() {
  const values = [
    { icon: Star, title: 'Kualitas Premium', description: 'Setiap telur melewati kontrol kualitas ketat untuk memastikan kesegaran dan nutrisi.' },
    { icon: Users, title: 'Kesejahteraan Hewan', description: 'Kami memastikan ayam-ayam kami hidup dalam kondisi terbaik, bebas stres, dan sehat.' },
    { icon: Check, title: 'Praktik Berkelanjutan', description: 'Menerapkan metode pertanian yang ramah lingkungan dan bertanggung jawab.' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="container mx-auto py-16 px-4"
    >
      <SectionHeader
        title="Kisah di Balik Setiap Telur"
        subtitle="Kami adalah peternakan keluarga yang berdedikasi untuk menyediakan telur ayam segar dan berkualitas tinggi."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src="/images/about_us.svg"
            alt="Tentang Kami"
            className="w-full h-auto rounded-lg shadow-lg"
          />
        </motion.div>
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h3 className="text-3xl font-bold text-primary mb-4">Misi Kami</h3>
          <p className="text-gray-700 leading-relaxed mb-6">
            Sejak awal, Ayam Telur didirikan dengan satu misi sederhana: menyediakan telur ayam
            terbaik yang tidak hanya lezat, tetapi juga diproduksi secara etis dan berkelanjutan.
            Kami percaya bahwa telur berkualitas dimulai dari ayam yang bahagia dan sehat,
            serta lingkungan yang terjaga.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Setiap telur yang Anda terima adalah hasil dari kerja keras, dedikasi, dan cinta
            kami terhadap peternakan. Kami bangga dengan setiap langkah proses kami,
            dari pakan alami hingga pengemasan yang cermat.
          </p>
        </motion.div>
      </div>

      <SectionHeader
        title="Nilai-Nilai Inti Kami"
        subtitle="Prinsip-prinsip yang membimbing setiap keputusan dan tindakan kami."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {values.map((value, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            className="bg-white p-8 rounded-lg shadow-md text-center border-b-4 border-accent hover:shadow-xl transition-shadow duration-300"
          >
            <value.icon size={60} className="text-accent mx-auto mb-6" />
            <h4 className="text-2xl font-semibold text-gray-800 mb-3">{value.title}</h4>
            <p className="text-gray-600">{value.description}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="text-center mt-12"
      >
        <h3 className="text-3xl font-bold text-primary mb-4">Visi Kami</h3>
        <p className="text-gray-700 max-w-3xl mx-auto leading-relaxed">
          Menjadi penyedia telur ayam terkemuka yang dikenal karena kualitas tak tertandingi,
          praktik peternakan yang etis, dan komitmen terhadap keberlanjutan lingkungan.
          Kami bercita-cita untuk membawa kebaikan dari alam langsung ke setiap rumah tangga.
        </p>
      </motion.div>
    </motion.div>
  )
}

export default About