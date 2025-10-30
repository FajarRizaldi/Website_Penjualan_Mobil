"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useMemo } from 'react';
import { useParams } from 'next/navigation';
import { getCarById } from '@/lib/cars';
import { ShoppingCart, ArrowLeft } from 'lucide-react';

export default function CarDetailPage() {
  const params = useParams();
  const id = Number(params?.id);
  const car = useMemo(() => getCarById(id), [id]);

  if (!car) {
    return (
      <main className="min-h-screen pt-24 container-custom">
        <div className="text-center">
          <h1 className="section-heading">Mobil tidak ditemukan</h1>
          <Link href="/" className="btn-secondary inline-flex items-center gap-2 mt-6">
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Beranda
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 pt-20">
      <div className="container-custom">
        <div className="mb-6">
          <Link href="/" className="btn-secondary inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Kembali
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="relative w-full h-72 sm:h-96 rounded-2xl overflow-hidden bg-gray-200 dark:bg-gray-700">
            {car.image && (
              <Image src={car.image} alt={car.name} fill className="object-cover" unoptimized />
            )}
          </div>

          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">{car.name}</h1>
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-4">{car.price}</div>

            <p className="text-gray-600 dark:text-gray-400 mb-6">{car.description}</p>

            <div className="grid grid-cols-2 gap-3 mb-6 text-sm">
              <div className="flex items-center text-gray-600 dark:text-gray-400"><span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>Tahun: <span className="font-semibold ml-1 text-gray-900 dark:text-white">{car.year}</span></div>
              <div className="flex items-center text-gray-600 dark:text-gray-400"><span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>KM: <span className="font-semibold ml-1 text-gray-900 dark:text-white">{car.km.toLocaleString()}</span></div>
              <div className="flex items-center text-gray-600 dark:text-gray-400"><span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>Bahan Bakar: <span className="font-semibold ml-1 text-gray-900 dark:text-white">{car.fuel}</span></div>
              <div className="flex items-center text-gray-600 dark:text-gray-400 min-w-0"><span className="w-2 h-2 bg-orange-500 rounded-full mr-2"></span><span className="flex-shrink-0">Transmisi:</span><span className="font-semibold ml-1 text-gray-900 dark:text-white capitalize truncate">{car.transmission}</span></div>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {car.features.map((f, i) => (
                <span key={i} className="badge-primary text-xs">{f}</span>
              ))}
            </div>

            <div className="flex gap-2">
              <button className="btn-primary inline-flex items-center gap-2">
                <ShoppingCart className="w-4 h-4" />
                Keranjang
              </button>
              <Link href={`/pembayaran?carId=${car.id}`} className="btn-secondary">Beli Sekarang</Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}


