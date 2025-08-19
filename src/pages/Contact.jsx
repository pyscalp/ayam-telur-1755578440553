import React from 'react'
import { motion } from 'framer-motion'
import SectionHeader from '../components/SectionHeader'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

function Contact() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm()

  const onSubmit = (data) => {
    console.log(data)
    toast.success('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.')
    reset()
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="container mx-auto py-16 px-4"
    >
      <SectionHeader
        title="Hubungi Kami"
        subtitle="Kami senang mendengar dari Anda! Jangan ragu untuk menghubungi kami untuk pertanyaan, pemesanan, atau kemitraan."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8 }}
          className="bg-white p-8 rounded-lg shadow-lg border-t-8 border-primary"
        >
          <h3 className="text-2xl font-bold text-primary mb-6">Kirim Pesan kepada Kami</h3>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-gray-700 text-sm font-bold mb-2">Nama Lengkap</label>
              <input
                type="text"
                id="name"
                {...register('name', { required: 'Nama lengkap wajib diisi' })}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline focus:border-accent"
              />
              {errors.name && <p className="text-red-500 text-xs italic mt-1">{errors.name.message}</p>}
            </div>
            <div>
              <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">Email</label>
              <input
                type="email"
                id="email"
                {...register('email', {
                  required: 'Email wajib diisi',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Alamat email tidak valid'
                  }
                })}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline focus:border-accent"
              />
              {errors.email && <p className="text-red-500 text-xs italic mt-1">{errors.email.message}</p>}
            </div>
            <div>
              <label htmlFor="subject" className="block text-gray-700 text-sm font-bold mb-2">Subjek</label>
              <input
                type="text"
                id="subject"
                {...register('subject', { required: 'Subjek wajib diisi' })}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline focus:border-accent"
              />
              {errors.subject && <p className="text-red-500 text-xs italic mt-1">{errors.subject.message}</p>}
            </div>
            <div>
              <label htmlFor="message" className="block text-gray-700 text-sm font-bold mb-2">Pesan Anda</label>
              <textarea
                id="message"
                rows="5"
                {...register('message', { required: 'Pesan wajib diisi' })}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline focus:border-accent"
              ></textarea>
              {errors.message && <p className="text-red-500 text-xs italic mt-1">{errors.message.message}</p>}
            </div>
            <button
              type="submit"
              className="bg-accent hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-full transition-all duration-300 shadow-lg"
            >
              Kirim Pesan
            </button>
          </form>
        </motion.div>

        <motion.div
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-white p-8 rounded-lg shadow-lg border-t-8 border-secondary"
        >
          <h3 className="text-2xl font-bold text-secondary mb-6">Informasi Kontak</h3>
          <ul className="space-y-6 text-gray-700">
            <li className="flex items-start gap-4">
              <MapPin size={24} className="text-accent flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-lg">Alamat Kami</h4>
                <p>Jl. Peternakan Indah No. 123</p>
                <p>Kota Telur, 12345</p>
                <p>Indonesia</p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <Phone size={24} className="text-accent flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-lg">Telepon</h4>
                <p>(021) 123-4567</p>
                <p>(021) 765-4321</p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <Mail size={24} className="text-accent flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-lg">Email</h4>
                <p>info@ayamtelur.com</p>
                <p>support@ayamtelur.com</p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <Clock size={24} className="text-accent flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-lg">Jam Operasional</h4>
                <p>Senin - Jumat: 08:00 - 17:00 WIB</p>
                <p>Sabtu: 08:00 - 12:00 WIB</p>
                <p>Minggu: Tutup</p>
              </div>
            </li>
          </ul>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="text-center mt-16"
      >
        <h3 className="text-3xl font-bold text-primary mb-4">Temukan Kami di Peta</h3>
        <div className="aspect-w-16 aspect-h-9 w-full rounded-lg overflow-hidden shadow-lg border-4 border-primary">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.3005000000007!2d106.8271!3d-6.2088!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e945e4e7b1%3A0x5027a0c5c1f8d00!2sJakarta!5e0!3m2!1sen!2sid!4v1678901234567!5m2!1sen!2sid"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Lokasi Ayam Telur"
          ></iframe>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default Contact