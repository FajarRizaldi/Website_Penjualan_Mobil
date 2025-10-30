import { NextResponse } from 'next/server';
import { getCarById } from '@/lib/cars';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, method, carId, amount } = body || {};

    if (!name || !email || !phone || !method || !carId || !amount) {
      return NextResponse.json({ message: 'Data tidak lengkap' }, { status: 400 });
    }

    const car = getCarById(Number(carId));
    if (!car) {
      return NextResponse.json({ message: 'Mobil tidak ditemukan' }, { status: 404 });
    }

    // Validasi jumlah minimal sesuai harga mobil (dalam Juta)
    if (Number(amount) < car.priceValue) {
      return NextResponse.json({ message: 'Jumlah pembayaran kurang dari harga mobil' }, { status: 400 });
    }

    // Simulasi pembuatan paymentId
    const paymentId = `PAY-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    // Di sini biasanya integrasi ke payment gateway (Midtrans/Xendit/etc)
    // Untuk demo, langsung sukses
    return NextResponse.json({ success: true, paymentId });
  } catch (err) {
    return NextResponse.json({ message: 'Terjadi kesalahan server' }, { status: 500 });
  }
}


