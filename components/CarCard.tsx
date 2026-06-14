import Image from 'next/image';
import Link from 'next/link';
import { Car } from '@/data/cars';
import { Users, Fuel, Gauge, Snowflake, Briefcase } from 'lucide-react';

interface CarCardProps {
  car: Car;
}

export default function CarCard({ car }: CarCardProps) {
  return (
    <div className="glass-card flex flex-col h-full overflow-hidden group">
      {/* Image Container */}
      <div className="relative h-56 w-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent z-10" />
        <Image 
          src={car.image} 
          alt={car.name} 
          fill
          className="object-cover transform group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute top-4 right-4 z-20 bg-background/80 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-primary-blue border border-primary-blue/30">
          ${car.pricePerDay}/DAY
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow relative z-20 -mt-6">
        <div className="mb-1 text-xs font-bold text-gray-400 uppercase tracking-widest">{car.brand}</div>
        <h3 className="text-2xl font-display font-bold text-white mb-1">
          {car.name}
        </h3>
        {car.edition && (
          <div className="text-sm font-semibold text-primary-purple mb-4">
            {car.edition}
          </div>
        )}
        
        <p className="text-gray-400 text-sm mb-6 line-clamp-2">
          {car.description}
        </p>

        {/* Features Grid */}
        <div className="grid grid-cols-2 gap-3 mb-6 flex-grow">
          <div className="flex items-center text-xs text-gray-300 gap-2">
            <Users size={14} className="text-primary-blue" />
            <span>{car.features.seats} Seats</span>
          </div>
          <div className="flex items-center text-xs text-gray-300 gap-2">
            <Gauge size={14} className="text-primary-purple" />
            <span>{car.features.transmission}</span>
          </div>
          <div className="flex items-center text-xs text-gray-300 gap-2">
            <Fuel size={14} className="text-primary-orange" />
            <span className="truncate">{car.features.fuel}</span>
          </div>
          {car.features.ac && (
            <div className="flex items-center text-xs text-gray-300 gap-2">
              <Snowflake size={14} className="text-primary-blue" />
              <span>A/C</span>
            </div>
          )}
        </div>

        {/* Action */}
        <Link 
          href={`/vehiculos/${car.slug}`}
          className="w-full block text-center py-3 px-4 rounded-xl font-bold text-sm bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primary-purple/50 transition-all text-white"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
