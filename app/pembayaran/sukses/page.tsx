"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function PembayaranSuksesPage() {
  const search = useSearchParams();
  const paymentId = search.get("paymentId");

  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 pt-24">
      <div className="container-custom max-w-2xl text-center">
        <h1 className="section-heading mb-2">Pembayaran Berhasil</h1>
        <p className="section-description">Terima kasih! Pesanan Anda sedang diproses.</p>
        {paymentId && (
          <div className="mt-6">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-3">ID Pembayaran: <span className="font-semibold text-gray-900 dark:text-white">{paymentId}</span></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 justify-items-center">
              <div>
                <div className="text-xs text-gray-500 dark:text-gray-400 mb-2">QR Code (scan untuk verifikasi)</div>
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(paymentId)}`}
                  alt="QR Pembayaran"
                  className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white"
                  width={220}
                  height={220}
                />
              </div>
              <div>
                <div className="text-xs text-gray-500 dark:text-gray-400 mb-2">Barcode (Code128)</div>
                <img
                  src={`https://barcode.tec-it.com/barcode.ashx?data=${encodeURIComponent(paymentId)}&code=Code128&translate-esc=true`}
                  alt="Barcode Pembayaran"
                  className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white p-2"
                />
              </div>
            </div>
          </div>
        )}
        <div className="mt-10 flex gap-3 justify-center">
          <Link href="/" className="btn-secondary">Kembali ke Beranda</Link>
          <Link href="/layanan" className="btn-primary">Hubungi Sales</Link>
        </div>
      </div>
    </main>
  );
}


