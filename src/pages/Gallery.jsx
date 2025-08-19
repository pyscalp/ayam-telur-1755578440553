import React from 'react'
import { motion } from 'framer-motion'
import SectionHeader from '../components/SectionHeader'
import { Image } from 'lucide-react'

function Gallery() {
  const images = [
    { src: '/images/farm_view.svg', alt: 'Pemandangan Peternakan', description: 'Keindahan peternakan kami yang luas dan asri.' },
    { src: '/images/chicken_farm.svg', alt: 'Ayam di Peternakan', description: 'Ayam-ayam kami yang sehat dan bahagia berkeliaran bebas.' },
    { src: '/images/egg_basket.svg', alt: 'Keranjang Telur Segar', description: 'Telur-telur segar yang baru saja dipanen dari sarang.' },
    { src: '/images/fresh_egg.svg', alt: 'Telur Ayam Premium', description: 'Telur pilihan dengan kualitas premium dan cangkang kuat.' },
    { src: '/images/chicken_close.svg', alt: 'Ayam Dekat', description: 'Potret dekat ayam kami, simbol kesehatan dan kebahagiaan.' },
    { src: '/images/egg_product_1.svg', alt: 'Telur Dikemas', description: 'Telur yang siap dikemas dengan standar kebersihan tinggi.' },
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
        title="Melihat Lebih Dekat Peternakan Kami"
        subtitle="Jelajahi galeri foto kami untuk melihat bagaimana telur segar kami diproduksi dengan cinta dan perhatian."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {images.map((img, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group"
          >
            <div className="relative overflow-hidden">
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-64 object-cover transform group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-70 transition-opacity duration-300 flex items-center justify-center">
                <Image size={48} className="text-white" />
              </div>
            </div>
            <div className="p-4 text-center">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{img.alt}</h3>
              <p className="text-gray-600 text-sm">{img.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="text-center mt-16 bg-blue-50 p-10 rounded-lg shadow-md border border-primary"
      >
        <h2 className="text-3xl font-bold text-primary mb-4">Kualitas yang Bisa Anda Lihat</h2>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto">
          Setiap gambar menceritakan kisah tentang komitmen kami terhadap kualitas,
          kesejahteraan hewan, dan lingkungan yang sehat. Kami bangga dengan apa yang kami lakukan.
        </p>
      </motion.div>
    </motion.div>
  )
}

export default Gallery