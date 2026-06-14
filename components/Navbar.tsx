import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 top-0 left-0 border-b border-white/5 bg-background/80 backdrop-blur-lg transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-2 group">
              {/* Note: Using text since we don't have the actual logo file. 
                  Users should replace this with an <img /> or next/image later. */}
              <div className="text-2xl font-display font-black tracking-tighter">
                <span className="text-gradient group-hover:opacity-80 transition-opacity">3MOTION</span>
              </div>
            </Link>
          </div>

          {/* Navigation Links (Desktop) */}
          <div className="hidden md:flex space-x-8 items-center">
            <Link href="/#fleet" className="text-gray-300 hover:text-white font-medium text-sm transition-colors">
              Our Fleet
            </Link>
            <Link href="/#benefits" className="text-gray-300 hover:text-white font-medium text-sm transition-colors">
              Why Us
            </Link>
            <a href="tel:+17869359125" className="text-gray-300 hover:text-white font-medium text-sm transition-colors">
              (786) 935-9125
            </a>
            
            <a 
              href="https://turo.com/" 
              target="_blank" 
              rel="noreferrer"
              className="bg-gradient-3motion text-white px-6 py-2.5 rounded-full font-bold text-sm uppercase tracking-wide hover:opacity-90 transition-opacity shadow-[0_0_15px_rgba(138,43,226,0.5)]"
            >
              Book Now
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
             <a 
              href="https://turo.com/" 
              target="_blank" 
              rel="noreferrer"
              className="text-white text-xs font-bold uppercase tracking-wide bg-gradient-3motion px-4 py-2 rounded-full mr-4"
            >
              Book
            </a>
            <button className="text-gray-300 hover:text-white p-2">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
