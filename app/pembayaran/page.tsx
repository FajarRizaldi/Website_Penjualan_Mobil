"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { cars } from "@/lib/cars";
import { motion } from "framer-motion";

export default function PembayaranPage() {
  const router = useRouter();
  const search = useSearchParams();
  const carIdParam = search.get("carId");
  const selectedCar = useMemo(() => {
    const id = Number(carIdParam);
    return Number.isFinite(id) ? cars.find((c) => c.id === id) : undefined;
  }, [carIdParam]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    method: "Transfer Bank",
    carId: selectedCar?.id ?? "",
    amount: selectedCar?.priceValue ?? "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (selectedCar) {
      setForm((f) => ({ ...f, carId: selectedCar.id, amount: selectedCar.priceValue }));
    }
  }, [selectedCar]);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          method: form.method,
          carId: Number(form.carId),
          amount: Number(form.amount),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.message || "Gagal memproses pembayaran");
      router.push(`/pembayaran/sukses?paymentId=${data.paymentId}`);
    } catch (err: any) {
      setError(err.message || "Terjadi kesalahan");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 pt-24">
      <div className="container-custom max-w-3xl">
        <h1 className="section-heading text-center mb-2">Pembayaran</h1>
        <p className="section-description text-center mb-8">Lengkapi data untuk melanjutkan transaksi</p>

        {selectedCar && (
          <div className="mb-6 p-4 rounded-xl border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Mobil</div>
                <div className="font-semibold text-gray-900 dark:text-white">{selectedCar.name}</div>
              </div>
              <div className="text-blue-600 dark:text-blue-400 font-bold">Rp {selectedCar.priceValue.toLocaleString()} Juta</div>
            </div>
          </div>
        )}

        <form onSubmit={onSubmit} className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-soft border border-gray-100 dark:border-gray-800">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-2 text-gray-700 dark:text-gray-300">Nama Lengkap</label>
              <input name="name" value={form.name} onChange={onChange} required className="input w-full" placeholder="Nama Anda" />
            </div>
            <div>
              <label className="block text-sm mb-2 text-gray-700 dark:text-gray-300">Email</label>
              <input type="email" name="email" value={form.email} onChange={onChange} required className="input w-full" placeholder="email@contoh.com" />
            </div>
            <div>
              <label className="block text-sm mb-2 text-gray-700 dark:text-gray-300">No. Telepon</label>
              <input name="phone" value={form.phone} onChange={onChange} required className="input w-full" placeholder="08xxxxxxxxxx" />
            </div>
            <div>
              <label className="block text-sm mb-2 text-gray-700 dark:text-gray-300">Metode Pembayaran</label>
              <select name="method" value={form.method} onChange={onChange} className="input w-full">
                <option>Transfer Bank</option>
                <option>Kartu Kredit</option>
                <option>QRIS</option>
              </select>
            </div>
            <div>
              <label className="block text-sm mb-2 text-gray-700 dark:text-gray-300">ID Mobil</label>
              <input name="carId" value={String(form.carId)} onChange={onChange} required className="input w-full" placeholder="1" />
            </div>
            <div>
              <label className="block text-sm mb-2 text-gray-700 dark:text-gray-300">Jumlah (Juta)</label>
              <input type="number" min={1} step={1} name="amount" value={String(form.amount)} onChange={onChange} required className="input w-full" />
            </div>
          </div>

          {error && <div className="text-red-500 text-sm mt-4">{error}</div>}

          <motion.button type="submit" className="btn-primary mt-6 w-full" whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} disabled={submitting}>
            {submitting ? "Memproses..." : "Bayar Sekarang"}
          </motion.button>
        </form>
      </div>
    </main>
  );
}


