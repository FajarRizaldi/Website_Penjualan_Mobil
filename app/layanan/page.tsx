"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Car, Wrench, DollarSign, Shield, CheckCircle, ArrowLeft } from 'lucide-react';

export default function LayananPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 pt-24">
      <div className="container-custom">
        <div className="mb-6">
          <Link href="/" className="btn-secondary inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Beranda
          </Link>
        </div>
        <div className="text-center mb-12">
          <h1 className="section-heading">Layanan Kami</h1>
          <p className="section-description">Semua yang Anda butuhkan untuk pengalaman beli dan kepemilikan mobil</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[{
            icon: <Car className="w-7 h-7" />, title: 'Beli Mobil', desc: 'Pilihan mobil terkurasi dengan inspeksi penuh dan harga transparan.'
          }, {
            icon: <DollarSign className="w-7 h-7" />, title: 'Kredit & Pembiayaan', desc: 'Simulasi cicilan, DP ringan, bunga kompetitif, proses cepat.'
          }, {
            icon: <Car className="w-7 h-7" />, title: 'Test Drive', desc: 'Jadwalkan test drive fleksibel di lokasi terdekat Anda.'
          }, {
            icon: <Wrench className="w-7 h-7" />, title: 'Service & Perawatan', desc: 'Perawatan berkala, suku cadang original, teknisi tersertifikasi.'
          }, {
            icon: <Shield className="w-7 h-7" />, title: 'Garansi & Asuransi', desc: 'Perlindungan menyeluruh untuk ketenangan berkendara.'
          }, {
            icon: <CheckCircle className="w-7 h-7" />, title: 'Jual / Trade-in', desc: 'Proses cepat, harga pantas, bisa tukar tambah.'
          }].map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="card-hover p-6"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-4">
                {s.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{s.title}</h3>
              <p className="text-gray-600 dark:text-gray-400">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <motion.a
            href="https://wa.me/6281212345678"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex px-8 py-4 text-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Hubungi Kami
          </motion.a>
        </div>
      </div>
    </main>
  );
}
