import React from 'react'
import { Globe, Mail, Phone, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-secondary text-white py-8 mt-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-4 text-accent">Ayam Telur</h3>
          <p className="text-sm">
            Menyediakan telur ayam segar berkualitas tinggi langsung dari peternakan kami.
            Komitmen kami adalah kualitas dan kepuasan pelanggan.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4 text-accent">Tautan Cepat</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-accent transition-colors duration-300">Beranda</Link></li>
            <li><Link to="/tentang" className="hover:text-accent transition-colors duration-300">Tentang Kami</Link></li>
            <li><Link to="/layanan" className="hover:text-accent transition-colors duration-300">Layanan</Link></li>
            <li><Link to="/galeri" className="hover:text-accent transition-colors duration-300">Galeri</Link></li>
            <li><Link to="/kontak" className="hover:text-accent transition-colors duration-300">Kontak</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4 text-accent">Hubungi Kami</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <MapPin size={18} /> Jl. Peternakan Indah No. 123, Kota Telur, Indonesia
            </li>
            <li className="flex items-center gap-2">
              <Phone size={18} /> (021) 123-4567
            </li>
            <li className="flex items-center gap-2">
              <Mail size={18} /> info@ayamtelur.com
            </li>
            <li className="flex items-center gap-2">
              <Globe size={18} /> www.ayamtelur.com
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm">
        &copy; {new Date().getFullYear()} Ayam Telur. Hak Cipta Dilindungi.
      </div>
    </footer>
  )
}

export default Footer