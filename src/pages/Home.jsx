import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import SectionHeader from '../components/SectionHeader'
import { Check } from 'lucide-react'

function Home() {
  const featureItems = [
    { text: 'Telur Segar Setiap Hari', icon: Check },
    { text: 'Kualitas Terjamin', icon: Check },
    { text: 'Pengiriman Cepat', icon: Check },
    { text: 'Pakan Alami & Sehat', icon: Check },
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Section */}
      <section
        className="relative bg-cover bg-center h-[60vh] md:h-[80vh] flex items-center justify-center text-white"
        style={{ backgroundImage: "url('/images/hero_bg.svg')" }}
      >
        <div className="absolute inset-0 bg-primary opacity-70"></div>
        <div className="relative z-10 text-center px-4">
          <motion.h1
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-4xl md:text-6xl font-extrabold leading-tight mb-4"
          >
            Selamat Datang di Dunia Telur Segar Kami!
          </motion.h1>
          <motion.p
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-lg md:text-xl max-w-3xl mx-auto mb-8"
          >
            Menyediakan telur ayam berkualitas tinggi, langsung dari peternakan kami ke meja Anda.
            Kesegaran dan nutrisi adalah prioritas kami.
          </motion.p>
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <Link
              to="/layanan"
              className="bg-accent hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-full text-lg transition-all duration-300 shadow-lg"
            >
              Lihat Produk Kami
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto py-16 px-4">
        <SectionHeader
          title="Mengapa Memilih Kami?"
          subtitle="Kami berkomitmen untuk menyediakan telur ayam terbaik dengan standar kualitas tertinggi."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featureItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-6 rounded-lg shadow-md text-center border-t-4 border-primary hover:shadow-xl transition-shadow duration-300"
            >
              <item.icon size={48} className="text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800">{item.text}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-secondary text-white py-16 px-4">
        <div className="container mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold mb-6"
          >
            Siap untuk Telur Segar Terbaik?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg mb-8 max-w-2xl mx-auto"
          >
            Jangan ragu untuk menghubungi kami untuk pemesanan atau pertanyaan lebih lanjut.
          </motion.p>
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Link
              to="/kontak"
              className="bg-accent hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-full text-lg transition-all duration-300 shadow-lg"
            >
              Hubungi Kami Sekarang
            </Link>
          </motion.div>
        </div>
      </section>
    </motion.div>
  )
}

export default Home