import React from 'react'
import { motion } from 'framer-motion'
import SectionHeader from '../components/SectionHeader'
import { Package, Truck, CreditCard } from 'lucide-react'

function Services() {
  const servicesList = [
    {
      icon: Package,
      title: 'Pasokan Telur Segar',
      description: 'Kami menyediakan telur ayam segar setiap hari, langsung dari peternakan kami. Kualitas dan kesegaran terjamin untuk kebutuhan rumah tangga maupun bisnis Anda.',
      image: '/images/fresh_egg.svg',
    },
    {
      icon: Truck,
      title: 'Pengiriman Cepat & Aman',
      description: 'Layanan pengiriman yang efisien dan aman untuk memastikan telur tiba di tempat Anda dalam kondisi prima. Kami melayani pengiriman dalam jumlah kecil maupun besar.',
      image: '/images/delivery_truck.svg',
    },
    {
      icon: CreditCard,
      title: 'Pemesanan Grosir',
      description: 'Untuk bisnis seperti restoran, hotel, atau toko kelontong, kami menawarkan harga khusus untuk pemesanan dalam jumlah besar. Hubungi kami untuk penawaran terbaik.',
      image: '/images/quality_check.svg',
    },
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
        title="Layanan Kami untuk Kebutuhan Telur Anda"
        subtitle="Kami berkomitmen untuk memberikan layanan terbaik dan telur berkualitas tinggi kepada pelanggan kami."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {servicesList.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            className="bg-white rounded-lg shadow-lg overflow-hidden border-t-8 border-primary hover:shadow-xl transition-shadow duration-300"
          >
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-48 object-contain p-4 bg-blue-50"
            />
            <div className="p-6 text-center">
              <service.icon size={48} className="text-primary mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-800 mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="text-center mt-16 bg-secondary text-white p-10 rounded-lg shadow-md"
      >
        <h2 className="text-3xl font-bold mb-4">Siap untuk Memesan?</h2>
        <p className="text-lg mb-6 max-w-2xl mx-auto">
          Kami siap melayani kebutuhan telur Anda dengan kualitas dan layanan terbaik.
          Hubungi kami sekarang untuk informasi lebih lanjut atau untuk melakukan pemesanan.
        </p>
        <Link
          to="/kontak"
          className="bg-accent hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-full text-lg transition-all duration-300 shadow-lg"
        >
          Hubungi Tim Penjualan
        </Link>
      </motion.div>
    </motion.div>
  )
}

export default Services