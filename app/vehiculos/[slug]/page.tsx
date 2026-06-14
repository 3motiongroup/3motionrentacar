import { cars } from '@/data/cars';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Users, Fuel, Gauge, Snowflake, ChevronLeft, CalendarCheck } from 'lucide-react';

export function generateStaticParams() {
  return cars.map((car) => ({
    slug: car.slug,
  }));
}

export default function CarPage({ params }: { params: { slug: string } }) {
  const car = cars.find((c) => c.slug === params.slug);

  if (!car) {
    notFound();
  }

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back button */}
        <Link 
          href="/#fleet" 
          className="inline-flex items-center text-sm font-bold text-gray-400 hover:text-white transition-colors mb-8 group"
        >
          <ChevronLeft className="w-4 h-4 mr-1 transform group-hover:-translate-x-1 transition-transform" />
          BACK TO FLEET
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Column: Images */}
          <div className="space-y-6">
            <div className="relative h-[400px] md:h-[500px] w-full rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_40px_rgba(0,229,255,0.1)]">
               <Image 
                src={car.image} 
                alt={car.name} 
                fill
                className="object-cover"
                priority
              />
            </div>
            {/* Gallery Miniatures (if more than 1) */}
            {car.gallery.length > 1 && (
              <div className="grid grid-cols-3 gap-4">
                {car.gallery.map((img, idx) => (
                  <div key={idx} className="relative h-24 rounded-xl overflow-hidden border border-white/10 cursor-pointer hover:border-primary-blue/50 transition-colors">
                    <Image src={img} alt={`${car.name} ${idx}`} fill className="object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Details */}
          <div className="glass-card p-8 md:p-10">
            <div className="mb-2 text-sm font-bold text-primary-purple uppercase tracking-widest">{car.brand}</div>
            <h1 className="text-4xl md:text-5xl font-display font-black text-white mb-2">
              {car.name}
            </h1>
            {car.edition && (
              <div className="text-lg font-semibold text-gray-400 mb-6">
                {car.edition}
              </div>
            )}

            <div className="flex items-end gap-2 mb-8 pb-8 border-b border-white/10">
              <span className="text-5xl font-black text-gradient">${car.pricePerDay}</span>
              <span className="text-gray-400 font-medium mb-1">/ day</span>
              <span className="mx-4 text-gray-600">|</span>
              <span className="text-xl font-bold text-white">${car.pricePerWeek}</span>
              <span className="text-gray-400 text-sm mb-1">/ week</span>
            </div>

            <p className="text-gray-300 text-lg mb-10 leading-relaxed font-light">
              {car.description}
            </p>

            <h3 className="text-xl font-bold text-white mb-6">Key Features</h3>
            <div className="grid grid-cols-2 gap-y-6 gap-x-4 mb-12">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-blue/10 flex items-center justify-center">
                  <Users className="text-primary-blue w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase font-bold">Seats</div>
                  <div className="text-white font-medium">{car.features.seats} Passengers</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-purple/10 flex items-center justify-center">
                  <Gauge className="text-primary-purple w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase font-bold">Transmission</div>
                  <div className="text-white font-medium">{car.features.transmission}</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-orange/10 flex items-center justify-center">
                  <Fuel className="text-primary-orange w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase font-bold">Fuel Economy</div>
                  <div className="text-white font-medium">{car.features.fuel}</div>
                </div>
              </div>

              {car.features.ac && (
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-blue/10 flex items-center justify-center">
                    <Snowflake className="text-primary-blue w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 uppercase font-bold">Climate</div>
                    <div className="text-white font-medium">A/C Equipped</div>
                  </div>
                </div>
              )}
            </div>

            {/* CTA */}
            <a 
              href={car.bookingLink}
              target="_blank"
              rel="noreferrer"
              className="w-full flex items-center justify-center gap-3 py-5 rounded-xl bg-gradient-3motion text-white font-black text-lg uppercase tracking-wide hover:opacity-90 transition-opacity shadow-[0_0_30px_rgba(0,229,255,0.3)]"
            >
              <CalendarCheck className="w-6 h-6" />
              Check Availability
            </a>
            <p className="text-center text-xs text-gray-500 mt-4">
              You will be redirected to our booking partner to complete your reservation.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
