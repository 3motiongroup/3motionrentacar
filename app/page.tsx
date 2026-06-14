import Image from 'next/image';
import Link from 'next/link';
import { cars } from '@/data/cars';
import CarCard from '@/components/CarCard';
import { ShieldCheck, CircleDollarSign, CalendarDays, MapPin } from 'lucide-react';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-gradient-radial from-primary-purple/20 via-background to-background opacity-50 -z-10 pointer-events-none" />
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-blue/20 rounded-full blur-[100px] -z-10 pointer-events-none" />
        <div className="absolute top-40 -left-40 w-96 h-96 bg-primary-orange/20 rounded-full blur-[100px] -z-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-display font-black tracking-tight mb-6 leading-tight">
            PREMIUM CARS. <br className="hidden md:block" />
            <span className="text-gradient">UNFORGETTABLE</span><br />
            EXPERIENCES.
          </h1>
          <p className="mt-4 text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto font-light mb-10">
            Clean cars. Full tank. Smooth ride. Every time.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              href="#fleet" 
              className="px-8 py-4 rounded-full bg-gradient-3motion text-white font-bold tracking-wide uppercase hover:opacity-90 transition-opacity shadow-[0_0_20px_rgba(138,43,226,0.4)]"
            >
              Explore Fleet
            </Link>
            <a 
              href="https://turo.com/" 
              target="_blank"
              rel="noreferrer"
              className="px-8 py-4 rounded-full bg-white/5 border border-white/20 text-white font-bold tracking-wide uppercase hover:bg-white/10 transition-colors"
            >
              Book on Turo
            </a>
          </div>
        </div>
      </section>

      {/* Fleet Section */}
      <section id="fleet" className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-primary-orange uppercase tracking-widest mb-2">Our Vehicles</h2>
            <h3 className="text-4xl font-display font-black text-white">Choose Your Ride</h3>
            <div className="w-24 h-1 bg-gradient-3motion mx-auto mt-6 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-24 bg-surface relative overflow-hidden border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
             <h2 className="text-sm font-bold text-primary-blue uppercase tracking-widest mb-2">Why Us</h2>
             <h3 className="text-4xl font-display font-black text-white">Driven By Quality</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="glass-card p-8 text-center border-t-4 border-t-primary-blue">
              <div className="w-16 h-16 mx-auto bg-primary-blue/10 rounded-full flex items-center justify-center mb-6">
                <ShieldCheck className="text-primary-blue" size={32} />
              </div>
              <h4 className="text-lg font-bold text-white mb-2">Reliable Cars</h4>
              <p className="text-sm text-gray-400">Quality you can trust for every single trip.</p>
            </div>

            <div className="glass-card p-8 text-center border-t-4 border-t-primary-purple">
              <div className="w-16 h-16 mx-auto bg-primary-purple/10 rounded-full flex items-center justify-center mb-6">
                <CircleDollarSign className="text-primary-purple" size={32} />
              </div>
              <h4 className="text-lg font-bold text-white mb-2">Affordable Rates</h4>
              <p className="text-sm text-gray-400">Best value guaranteed. No hidden fees ever.</p>
            </div>

            <div className="glass-card p-8 text-center border-t-4 border-t-primary-orange">
              <div className="w-16 h-16 mx-auto bg-primary-orange/10 rounded-full flex items-center justify-center mb-6">
                <CalendarDays className="text-primary-orange" size={32} />
              </div>
              <h4 className="text-lg font-bold text-white mb-2">Flexible Rentals</h4>
              <p className="text-sm text-gray-400">Daily, weekly & monthly options to fit your needs.</p>
            </div>

            <div className="glass-card p-8 text-center border-t-4 border-t-primary-blue">
              <div className="w-16 h-16 mx-auto bg-primary-blue/10 rounded-full flex items-center justify-center mb-6">
                <MapPin className="text-primary-blue" size={32} />
              </div>
              <h4 className="text-lg font-bold text-white mb-2">Pick Up & Delivery</h4>
              <p className="text-sm text-gray-400">Sanford Airport, Rail Station, or we come to you.</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-3motion opacity-10" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
           <h2 className="text-4xl md:text-5xl font-display font-black text-white mb-6">Ready for the road?</h2>
           <p className="text-xl text-gray-300 mb-10">Discounts available for long term rentals. Contact us today.</p>
           <a 
              href="tel:+17869359125" 
              className="inline-block px-10 py-5 rounded-full bg-white text-background font-black tracking-wide uppercase hover:scale-105 transition-transform"
            >
              Call (786) 935-9125
            </a>
        </div>
      </section>
    </>
  );
}
