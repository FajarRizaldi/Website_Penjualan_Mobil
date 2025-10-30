"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  Search, 
  Car, 
  Shield, 
  Star, 
  Heart, 
  ShoppingCart, 
  Scale, 
  Sun, 
  Moon,
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  CheckCircle,
  ArrowRight,
  Sparkles
} from 'lucide-react';

import type { Car as CarType } from '@/types/car';
import { cars as carsData } from '@/lib/cars';

// Animasi variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1
  }
};

const staggerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function Home() {
  const router = useRouter();
  // State untuk filter
  const [filters, setFilters] = useState({
    brand: 'Semua',
    priceRange: 'Semua',
    fuelType: 'Semua',
    transmission: 'Semua'
  });

  // State untuk loading
  const [loading, setLoading] = useState(false);

  // State untuk search
  const [searchTerm, setSearchTerm] = useState('');

  // State untuk cart dan wishlist
  const [cart, setCart] = useState<CarType[]>([]);
  const [wishlist, setWishlist] = useState<CarType[]>([]);
  const [comparison, setComparison] = useState<CarType[]>([]);

  // State untuk modal
  const [showCart, setShowCart] = useState(false);
  const [showWishlist, setShowWishlist] = useState(false);
  const [showComparison, setShowComparison] = useState(false);
  const [showContact, setShowContact] = useState(false);

  // State untuk dark mode
  const [darkMode, setDarkMode] = useState(false);
  const [mounted, setMounted] = useState(false);

  // State untuk active section
  const [activeSection, setActiveSection] = useState('hero');

  // Initialize dark mode dari localStorage
  useEffect(() => {
    setMounted(true);
    const isDark = localStorage.getItem('darkMode') === 'true';
    setDarkMode(isDark);
  }, []);

  // Apply dark mode class
  useEffect(() => {
    if (mounted) {
      if (darkMode) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      localStorage.setItem('darkMode', darkMode.toString());
    }
  }, [darkMode, mounted]);

  // Scroll spy untuk navigation
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'cars', 'features', 'testimonials'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Data mobil lengkap (dipindah ke '@/lib/cars')
  const cars: CarType[] = carsData;

  // Handle filter change dengan loading
  const handleFilterChange = (newFilters: typeof filters) => {
    setLoading(true);
    setFilters(newFilters);
    setTimeout(() => setLoading(false), 500);
  };

  // Filter cars berdasarkan search dan filter
  const filteredCars = cars.filter(car => {
    const matchesSearch = searchTerm === '' || 
      car.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      car.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      car.fuel.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesBrand = filters.brand === 'Semua' || car.name.includes(filters.brand);
    const matchesFuel = filters.fuelType === 'Semua' || car.fuel === filters.fuelType;
    const matchesTransmission = filters.transmission === 'Semua' || car.transmission === filters.transmission;
    
    let matchesPrice = true;
    if (filters.priceRange === 'Dibawah 500M') {
      matchesPrice = car.priceValue < 500;
    } else if (filters.priceRange === '500M-800M') {
      matchesPrice = car.priceValue >= 500 && car.priceValue < 800;
    } else if (filters.priceRange === '800M-1B') {
      matchesPrice = car.priceValue >= 800 && car.priceValue < 1000;
    } else if (filters.priceRange === 'Diatas 1B') {
      matchesPrice = car.priceValue >= 1000;
    }
    
    return matchesSearch && matchesBrand && matchesFuel && matchesTransmission && matchesPrice;
  });

  // Cart functions
  const addToCart = (car: CarType) => {
    const newItem = { 
      ...car, 
      cartId: Date.now() + Math.random(),
      quantity: 1 
    };
    setCart([...cart, newItem]);
    
    // Show notification
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('Berhasil Ditambahkan', {
        body: `${car.name} telah ditambahkan ke keranjang`,
        icon: '/favicon.ico'
      });
    }
  };

  const removeFromCart = (cartId: number | undefined) => {
    if (!cartId) return;
    setCart(cart.filter(item => item.cartId !== cartId));
  };

  const clearCart = () => {
    setCart([]);
    setShowCart(false);
  };

  // Wishlist functions
  const addToWishlist = (car: CarType) => {
    if (!wishlist.find(item => item.id === car.id)) {
      setWishlist([...wishlist, car]);
    }
  };

  const removeFromWishlist = (id: number) => {
    setWishlist(wishlist.filter(item => item.id !== id));
  };

  // Comparison functions
  const addToComparison = (car: CarType) => {
    if (comparison.length < 3 && !comparison.find(item => item.id === car.id)) {
      setComparison([...comparison, car]);
    }
  };

  const removeFromComparison = (id: number) => {
    setComparison(comparison.filter(item => item.id !== id));
  };

  const clearComparison = () => {
    setComparison([]);
  };

  // Calculate total price
  const calculateTotal = () => {
    return cart.reduce((total, item) => total + (item.priceValue || 0), 0);
  };

  // Handle search
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 300);
  };

  // Request notification permission
  const requestNotificationPermission = () => {
    if ('Notification' in window) {
      Notification.requestPermission();
    }
  };

  // Scroll to section
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900">
        <div className="loading-spinner-lg"></div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      {/* Fixed Header */}
      <header className="fixed top-0 left-0 right-0 z-50 glass dark:glass-dark border-b border-gray-200 dark:border-gray-800">
        <div className="container-custom">
          <div className="flex justify-between items-center h-16 lg:h-20">
            {/* Logo */}
            <Link href="/">
              <motion.div
                className="flex items-center space-x-3 group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
                  <Car className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900 dark:text-white font-heading">
                    UrNeed Showroom
                  </h1>
                  <p className="text-xs text-gray-500 dark:text-gray-400 hidden sm:block">
                    Temukan Mobil Impian
                  </p>
                </div>
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {[
                { id: 'hero', label: 'Beranda' },
                { id: 'cars', label: 'Mobil' },
                { id: 'features', label: 'Fitur' },
                { id: 'testimonials', label: 'Testimoni' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`nav-link ${activeSection === item.id ? 'nav-link-active' : ''}`}
                >
                  {item.label}
                </button>
              ))}
              <Link href="/layanan">
                <span className="nav-link">Layanan</span>
              </Link>
            </nav>

            {/* Action Buttons */}
            <div className="flex items-center space-x-3">
              {/* Dark Mode Toggle */}
              <motion.button
                onClick={() => setDarkMode(!darkMode)}
                className="btn-ghost rounded-full w-10 h-10"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {darkMode ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
              </motion.button>

              {/* Comparison Button */}
              <motion.button
                onClick={() => setShowComparison(true)}
                className="btn-ghost relative rounded-full w-10 h-10"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                title="Bandingkan Mobil"
              >
                <Scale className="w-5 h-5" />
                {comparison.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-green-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {comparison.length}
                  </span>
                )}
              </motion.button>

              {/* Wishlist Button */}
              <motion.button
                onClick={() => setShowWishlist(true)}
                className="btn-ghost relative rounded-full w-10 h-10"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                title="Wishlist"
              >
                <Heart className="w-5 h-5" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </motion.button>

              {/* Cart Button */}
              <motion.button
                onClick={() => setShowCart(true)}
                className="btn-ghost relative rounded-full w-10 h-10"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                title="Keranjang"
              >
                <ShoppingCart className="w-5 h-5" />
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cart.length}
                  </span>
                )}
              </motion.button>

              {/* Contact Button */}
              <motion.button
                onClick={() => setShowContact(true)}
                className="btn-primary hidden sm:flex"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Phone className="w-4 h-4 mr-2" />
                Kontak
              </motion.button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen relative flex items-center justify-center overflow-hidden pt-16">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-primary">
          <div className="absolute inset-0 bg-black/20"></div>
        </div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-blue-400 rounded-full opacity-30"
              initial={{
                x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1200),
                y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
              }}
              animate={{
                y: [0, -100, 0],
                opacity: [0, 0.5, 0],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        {/* Hero Content */}
        <div className="container-custom relative z-10">
          <motion.div
            className="text-center text-white max-w-6xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <motion.div
              className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-glass rounded-full px-6 py-3 mb-8 border border-white/20"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">Mobil Terbaik 2024</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight font-heading"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Temukan Mobil
              <span className="block text-gradient bg-gradient-to-r from-blue-200 to-cyan-200 mt-2">
                Impian Anda
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Jelajahi koleksi mobil terbaik dengan harga terbaik. 
              Pengalaman berbelanja mobil yang mudah, aman, dan terpercaya.
            </motion.p>

            {/* Search Form */}
            <motion.form
              onSubmit={handleSearch}
              className="flex flex-col md:flex-row gap-4 justify-center items-center mb-12 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <div className="relative w-full">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Cari mobil, merek, atau model..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input-search pl-12 text-lg py-4 bg-white/10 backdrop-blur-md border-white/20 text-white placeholder-gray-300"
                />
              </div>
              <motion.button
                type="submit"
                className="btn-primary w-full md:w-auto text-lg px-8 py-4"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Search className="w-5 h-5 mr-2" />
                Cari Mobil
              </motion.button>
            </motion.form>

            {/* Features Grid */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-4xl mx-auto"
              variants={staggerVariants}
              initial="hidden"
              animate="visible"
            >
              {[
                { 
                  icon: <Car className="w-8 h-8" />,
                  title: "500+ Mobil", 
                  desc: "Pilihan terbaik dari berbagai merek ternama" 
                },
                { 
                  icon: <Shield className="w-8 h-8" />,
                  title: "Garansi Resmi", 
                  desc: "Terjamin kualitas dengan garansi dari dealer resmi" 
                },
                { 
                  icon: <Star className="w-8 h-8" />,
                  title: "5★ Rating", 
                  desc: "Ribuan pelanggan puas dengan layanan kami" 
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="bg-white/10 backdrop-blur-glass rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 group"
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <div className="text-blue-200 group-hover:text-white transition-colors mb-4">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-300">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
              className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
            >
              <motion.button
                onClick={() => scrollToSection('cars')}
                className="text-white hover:text-blue-200 transition-colors"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <ArrowRight className="w-6 h-6 transform rotate-90" />
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Cars Section */}
      <section id="cars" className="section-padding bg-gray-50 dark:bg-gray-800">
        <div className="container-custom">
          {/* Section Header */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="section-heading">
              Mobil Tersedia
            </h2>
            <p className="section-description">
              Temukan mobil perfect sesuai kebutuhan dan budget Anda
            </p>
          </motion.div>

          {/* Filter Section */}
          <motion.div
            className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-soft mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  Filter Mobil
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Sesuaikan pencarian berdasarkan preferensi Anda
                </p>
              </div>
              <div className="flex items-center space-x-4 mt-4 lg:mt-0">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Menampilkan {filteredCars.length} dari {cars.length} mobil
                </span>
                <motion.button
                  onClick={() => handleFilterChange({
                    brand: 'Semua',
                    priceRange: 'Semua',
                    fuelType: 'Semua',
                    transmission: 'Semua'
                  })}
                  className="btn-ghost text-sm"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Reset Filter
                </motion.button>
              </div>
            </div>

            {/* Filter Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  label: 'Merek',
                  value: filters.brand,
                  options: ['Semua', 'Toyota', 'Mercedes-Benz', 'Audi', 'Honda', 'BMW', 'Mitsubishi', 'Hyundai'],
                  onChange: (value: string) => handleFilterChange({ ...filters, brand: value })
                },
                {
                  label: 'Harga',
                  value: filters.priceRange,
                  options: ['Semua', 'Dibawah 500M', '500M-800M', '800M-1B', 'Diatas 1B'],
                  onChange: (value: string) => handleFilterChange({ ...filters, priceRange: value })
                },
                {
                  label: 'Bahan Bakar',
                  value: filters.fuelType,
                  options: ['Semua', 'Bensin', 'Diesel', 'Hybrid'],
                  onChange: (value: string) => handleFilterChange({ ...filters, fuelType: value })
                },
                {
                  label: 'Transmisi',
                  value: filters.transmission,
                  options: ['Semua', 'Manual', 'Automatic'],
                  onChange: (value: string) => handleFilterChange({ ...filters, transmission: value })
                }
              ].map((filter, index) => (
                <div key={index}>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {filter.label}
                  </label>
                  <select
                    value={filter.value}
                    onChange={(e) => filter.onChange(e.target.value)}
                    className="input w-full"
                  >
                    {filter.options.map(option => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Cars Grid */}
          {loading ? (
            <div className="text-center py-12">
              <div className="loading-spinner-lg mx-auto"></div>
              <p className="mt-4 text-gray-600 dark:text-gray-400">Memuat mobil...</p>
            </div>
          ) : (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {filteredCars.map((car) => (
                <motion.div
                  key={car.id}
                  variants={itemVariants}
                  className="card-hover group flex flex-col h-full"
                >
                  {/* Car Image */}
                  <div className="relative h-48 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-600 dark:to-gray-700 overflow-hidden">
                    {car.image ? (
                      <Image
                        src={car.image}
                        alt={car.name}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                        priority={false}
                        unoptimized
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-4xl">🚗</div>
                    )}
                    
                    {/* Badge */}
                    <div className="absolute top-4 left-4">
                      <span className={`badge-primary ${car.badgeColor} text-white`}>
                        {car.badge}
                      </span>
                    </div>

                    {/* Quick Actions */}
                    <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                      <motion.button
                        onClick={() => addToWishlist(car)}
                        className="w-8 h-8 bg-white/90 dark:bg-gray-800/90 rounded-full flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        title="Add to Wishlist"
                      >
                        <Heart className={`w-4 h-4 ${
                          wishlist.some(item => item.id === car.id) ? 'text-red-500 fill-current' : ''
                        }`} />
                      </motion.button>
                      <motion.button
                        onClick={() => addToComparison(car)}
                        className="w-8 h-8 bg-white/90 dark:bg-gray-800/90 rounded-full flex items-center justify-center hover:bg-green-500 hover:text-white transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        title="Add to Comparison"
                        disabled={comparison.some(item => item.id === car.id) || comparison.length >= 3}
                      >
                        <Scale className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </div>

                  {/* Car Details */}
                  <div className="p-6 flex flex-col flex-1">
                    <div className="mb-3 min-w-0 space-y-1">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-500 transition-colors min-w-0 line-clamp-2">
                        {car.name}
                      </h3>
                      <span className="text-2xl font-bold text-blue-600 dark:text-blue-400 whitespace-nowrap">
                        {car.price}
                      </span>
                    </div>

                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 leading-relaxed line-clamp-2">
                      {car.description}
                    </p>

                    {/* Car Specs */}
                    <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                      <div className="flex items-center text-gray-600 dark:text-gray-400">
                        <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                        Tahun: <span className="font-semibold ml-1 text-gray-900 dark:text-white">{car.year}</span>
                      </div>
                      <div className="flex items-center text-gray-600 dark:text-gray-400">
                        <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                        KM: <span className="font-semibold ml-1 text-gray-900 dark:text-white">{car.km.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center text-gray-600 dark:text-gray-400">
                        <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                        Bahan Bakar: <span className="font-semibold ml-1 text-gray-900 dark:text-white">{car.fuel}</span>
                      </div>
                      <div className="flex items-center text-gray-600 dark:text-gray-400 min-w-0">
                        <span className="w-2 h-2 bg-orange-500 rounded-full mr-2"></span>
                        <span className="flex-shrink-0">Transmisi:</span>
                        <span className="font-semibold ml-1 text-gray-900 dark:text-white capitalize truncate">
                          {car.transmission}
                        </span>
                      </div>
                    </div>

                    {/* Features */}
                    <div className="flex flex-wrap gap-1 mb-4">
                      {car.features.slice(0, 3).map((feature, index) => (
                        <span
                          key={index}
                          className="badge-primary text-xs"
                        >
                          {feature}
                        </span>
                      ))}
                      {car.features.length > 3 && (
                        <span className="badge-primary text-xs">
                          +{car.features.length - 3}
                        </span>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-2 mt-auto">
                      <motion.button
                        onClick={() => addToCart(car)}
                        className="btn-primary flex-1 text-sm h-12 py-0 px-4 inline-flex items-center justify-center gap-2 whitespace-nowrap"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <ShoppingCart className="w-4 h-4" />
                        Keranjang
                      </motion.button>
                      <Link
                        href={`/cars/${car.id}`}
                        className="btn-secondary text-sm h-12 px-4 inline-flex items-center justify-center"
                      >
                        Detail
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Empty State */}
          {!loading && filteredCars.length === 0 && (
            <motion.div
              className="text-center py-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="text-6xl mb-4">🚗</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Tidak ada mobil yang sesuai
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Coba ubah kriteria filter atau kata kunci pencarian Anda
              </p>
              <motion.button
                onClick={() => {
                  handleFilterChange({
                    brand: 'Semua',
                    priceRange: 'Semua',
                    fuelType: 'Semua',
                    transmission: 'Semua'
                  });
                  setSearchTerm('');
                }}
                className="btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Tampilkan Semua Mobil
              </motion.button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="section-padding bg-white dark:bg-gray-900">
        <div className="container-custom">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="section-heading">
              Mengapa Memilih Kami?
            </h2>
            <p className="section-description">
              Layanan terbaik untuk pengalaman beli mobil yang tak terlupakan
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Shield className="w-8 h-8" />,
                title: "Garansi Terjamin",
                description: "Semua mobil dilengkapi dengan garansi resmi dan servis berkala dari dealer terpercaya",
                features: ["Garansi 1-3 tahun", "Service rutin", "Suku cadang original", "Buku servis lengkap"]
              },
              {
                icon: <Car className="w-8 h-8" />,
                title: "Test Drive Gratis",
                description: "Coba mobil pilihan Anda sebelum memutuskan dengan test drive yang nyaman",
                features: ["Jadwal fleksibel", "Multiple lokasi", "Pendamping ahli", "Tanpa biaya"]
              },
              {
                icon: <Star className="w-8 h-8" />,
                title: "Kualitas Terbaik",
                description: "Hanya mobil dengan kondisi terbaik yang kami tawarkan kepada pelanggan",
                features: ["Inspeksi ketat", "History lengkap", "Kondisi prima", "Bebas kecelakaan"]
              },
              {
                icon: <CheckCircle className="w-8 h-8" />,
                title: "Proses Mudah",
                description: "Dokumen lengkap dan proses pembelian yang simpel serta transparan",
                features: ["DP ringan", "Bunga kompetitif", "Proses cepat", "Dokumen aman"]
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card-hover text-center p-6"
              >
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4 text-blue-600 dark:text-blue-400">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {feature.description}
                </p>
                <ul className="space-y-2 text-left">
                  {feature.features.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container-custom relative z-10">
          <motion.div
            className="text-center text-white max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-heading">
              Siap Memiliki Mobil Impian Anda?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Hubungi kami sekarang untuk konsultasi gratis dan penawaran spesial. Tim ahli kami siap membantu Anda menemukan mobil yang tepat.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <motion.button
                onClick={() => setShowContact(true)}
                className="btn-primary bg-white text-blue-600 hover:bg-blue-50 text-lg px-8 py-4"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Phone className="w-5 h-5 mr-2" />
                Hubungi Sales
              </motion.button>
              <motion.button
                onClick={() => {
                  window.open('https://wa.me/6281212345678', '_blank');
                }}
                className="btn-secondary border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 py-4"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Chat WhatsApp
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="section-padding bg-gray-50 dark:bg-gray-800">
        <div className="container-custom">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="section-heading">
              Apa Kata Pelanggan Kami
            </h2>
            <p className="section-description">
              Ribuan pelanggan telah mempercayai kami untuk menemukan mobil impian mereka
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Budi Santoso",
                role: "Pembeli Toyota Camry",
                content: "Pengalaman beli mobil yang sangat menyenangkan! Prosesnya cepat dan mobil dalam kondisi prima. Sales sangat profesional dan membantu.",
                rating: 5,
                date: "2 minggu yang lalu"
              },
              {
                name: "Sari Dewi", 
                role: "Pembeli Honda CR-V",
                content: "Pelayanan yang excellent! Staff sangat membantu dan mobil sesuai dengan deskripsi. Proses kredit juga sangat mudah dan cepat.",
                rating: 5,
                date: "1 bulan yang lalu"
              },
              {
                name: "Ahmad Rizki",
                role: "Pembeli BMW X5", 
                content: "Website yang user-friendly dan proses transaksi yang aman. Pelayanan after sales juga sangat baik! Sangat recommended!",
                rating: 5,
                date: "3 bulan yang lalu"
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card-hover p-6"
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current mr-1" />
                  ))}
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-4 italic">
                  "{testimonial.content}"
                </p>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  {testimonial.date}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                  <Car className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold font-heading">Urneed Showroom</h3>
              </div>
              <p className="text-gray-400 mb-4">
                Temukan mobil impian Anda dengan mudah dan terpercaya. Layanan lengkap dari pembelian hingga after sales.
              </p>
              <div className="flex space-x-4">
                {[
                  { name: 'Facebook', icon: 'F', color: 'bg-blue-600' },
                  { name: 'Twitter', icon: 'T', color: 'bg-blue-400' },
                  { name: 'Instagram', icon: 'I', color: 'bg-pink-600' },
                  { name: 'YouTube', icon: 'Y', color: 'bg-red-600' }
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    href="#"
                    className={`w-10 h-10 ${social.color} rounded-full flex items-center justify-center hover:opacity-80 transition-opacity`}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    title={social.name}
                  >
                    <span className="text-sm font-bold">{social.icon}</span>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Tautan Cepat</h4>
              <ul className="space-y-2">
                {['Beranda', 'Katalog Mobil', 'Tentang Kami', 'Blog', 'Karir'].map((link, index) => (
                  <li key={index}>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Layanan</h4>
              <ul className="space-y-2">
                {['Beli Mobil', 'Jual Mobil', 'Service & Perawatan', 'Test Drive', 'Konsultasi Kredit'].map((service, index) => (
                  <li key={index}>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors">
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Kontak</h4>
              <ul className="space-y-3">
                <li className="flex items-center text-gray-400">
                  <Phone className="w-4 h-4 mr-3" />
                  (021) 1234-5678
                </li>
                <li className="flex items-center text-gray-400">
                  <MessageCircle className="w-4 h-4 mr-3" />
                  +62 812-3456-7890
                </li>
                <li className="flex items-center text-gray-400">
                  <MapPin className="w-4 h-4 mr-3" />
                  Jl. Mobil No. 123, Jakarta
                </li>
                <li className="flex items-center text-gray-400">
                  <Clock className="w-4 h-4 mr-3" />
                  Buka 09:00 - 18:00
                </li>
              </ul>
            </div>
          </div>
          
          {/* Bottom Bar */}
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 UrNeed Showroom. All rights reserved. | Developed with heart for car enthusiasts</p>
          </div>
        </div>
      </footer>

      {/* Cart Modal */}
      <AnimatePresence>
        {showCart && (
          <Modal
            title={`Keranjang (${cart.length})`}
            onClose={() => setShowCart(false)}
          >
            <div className="space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-8">
                  <ShoppingCart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">Keranjang Anda kosong</p>
                </div>
              ) : (
                <>
                  {cart.map((item) => (
                    <div key={item.cartId} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-xl">
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900 dark:text-white">{item.name}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{item.price}</p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.cartId)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                      >
                        Hapus
                      </button>
                    </div>
                  ))}
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                    <div className="flex justify-between text-lg font-bold text-gray-900 dark:text-white mb-4">
                      <span>Total:</span>
                      <span>Rp {calculateTotal().toLocaleString()} Juta</span>
                    </div>
                    <div className="flex space-x-2">
                      <button 
                        onClick={clearCart}
                        className="btn-secondary flex-1"
                      >
                        Kosongkan
                      </button>
                      <button 
                        onClick={() => {
                          const first = cart[0];
                          const target = first ? `/pembayaran?carId=${first.id}` : '/pembayaran';
                          setShowCart(false);
                          router.push(target);
                        }}
                        className="btn-primary flex-1"
                      >
                        Checkout
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </Modal>
        )}
      </AnimatePresence>

      {/* Wishlist Modal */}
      <AnimatePresence>
        {showWishlist && (
          <Modal
            title={`Wishlist (${wishlist.length})`}
            onClose={() => setShowWishlist(false)}
          >
            <div className="space-y-4">
              {wishlist.length === 0 ? (
                <div className="text-center py-8">
                  <Heart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">Wishlist Anda kosong</p>
                </div>
              ) : (
                wishlist.map((car) => (
                  <div key={car.id} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-xl">
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 dark:text-white">{car.name}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{car.price}</p>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => addToCart(car)}
                        className="text-blue-500 hover:text-blue-700 transition-colors text-sm"
                      >
                        + Cart
                      </button>
                      <button
                        onClick={() => removeFromWishlist(car.id)}
                        className="text-red-500 hover:text-red-700 transition-colors text-sm"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </Modal>
        )}
      </AnimatePresence>

      {/* Comparison Modal */}
      <AnimatePresence>
        {showComparison && (
          <Modal
            title={`Bandingkan Mobil (${comparison.length}/3)`}
            onClose={() => setShowComparison(false)}
            size="lg"
          >
            <div className="space-y-6">
              {comparison.length === 0 ? (
                <div className="text-center py-8">
                  <Scale className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">Belum ada mobil untuk dibandingkan</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {comparison.map((car) => (
                    <div key={car.id} className="border border-gray-200 dark:border-gray-700 rounded-xl p-4">
                      <div className="text-center mb-4">
                        <div className="text-4xl mb-2">🚗</div>
                        <h4 className="font-bold text-gray-900 dark:text-white">{car.name}</h4>
                        <p className="text-blue-600 dark:text-blue-400 font-semibold">{car.price}</p>
                      </div>
                      
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600 dark:text-gray-400">Tahun:</span>
                          <span className="font-semibold text-gray-900 dark:text-white">{car.year}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600 dark:text-gray-400">KM:</span>
                          <span className="font-semibold text-gray-900 dark:text-white">{car.km.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600 dark:text-gray-400">Bahan Bakar:</span>
                          <span className="font-semibold text-gray-900 dark:text-white">{car.fuel}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600 dark:text-gray-400">Transmisi:</span>
                          <span className="font-semibold text-gray-900 dark:text-white">{car.transmission}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => removeFromComparison(car.id)}
                        className="w-full mt-4 text-red-500 hover:text-red-700 text-sm"
                      >
                        Hapus
                      </button>
                    </div>
                  ))}
                </div>
              )}
              {comparison.length > 0 && (
                <div className="text-center">
                  <button
                    onClick={clearComparison}
                    className="text-red-500 hover:text-red-700 text-sm"
                  >
                    Hapus Semua
                  </button>
                </div>
              )}
            </div>
          </Modal>
        )}
      </AnimatePresence>

      {/* Contact Modal */}
      <AnimatePresence>
        {showContact && (
          <Modal
            title="Hubungi Kami"
            onClose={() => setShowContact(false)}
          >
            <div className="space-y-6">
              <div className="text-center">
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Tim sales kami siap membantu Anda menemukan mobil yang tepat
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <motion.a
                  href="tel:+622112345678"
                  className="flex items-center justify-center p-4 border border-gray-200 dark:border-gray-700 rounded-xl hover:border-blue-500 transition-colors group"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Phone className="w-6 h-6 text-blue-500 mr-3" />
                  <div className="text-left">
                    <p className="font-semibold text-gray-900 dark:text-white">Telepon</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">(021) 1234-5678</p>
                  </div>
                </motion.a>

                <motion.a
                  href="https://wa.me/6281212345678"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center p-4 border border-gray-200 dark:border-gray-700 rounded-xl hover:border-green-500 transition-colors group"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <MessageCircle className="w-6 h-6 text-green-500 mr-3" />
                  <div className="text-left">
                    <p className="font-semibold text-gray-900 dark:text-white">WhatsApp</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">+62 812-3456-7890</p>
                  </div>
                </motion.a>
              </div>

              <div className="text-center">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Atau kunjungi showroom kami:
                </p>
                <p className="font-semibold text-gray-900 dark:text-white mt-1">
                  Jl. Mobil No. 123, Jakarta
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Buka Senin - Minggu, 09:00 - 18:00
                </p>
              </div>
            </div>
          </Modal>
        )}
      </AnimatePresence>

      {/* Notification Permission Button */}
      <motion.button
        onClick={requestNotificationPermission}
        className="fixed bottom-4 left-4 btn-ghost bg-white dark:bg-gray-800 shadow-lg rounded-full w-12 h-12 flex items-center justify-center"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 2 }}
        title="Aktifkan Notifikasi"
      >
        <Bell className="w-5 h-5" />
      </motion.button>
    </main>
  );
}

// Modal Component
function Modal({ 
  title, 
  children, 
  onClose, 
  size = 'md' 
}: { 
  title: string; 
  children: React.ReactNode; 
  onClose: () => void;
  size?: 'sm' | 'md' | 'lg';
}) {
  const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-4xl'
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className={`bg-white dark:bg-gray-800 rounded-2xl w-full ${sizeClasses[size]} max-h-[90vh] overflow-hidden flex flex-col`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">
            {title}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {children}
        </div>
      </motion.div>
    </motion.div>
  );
}

// Bell Icon (untuk notification)
function Bell(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </svg>
  );
}