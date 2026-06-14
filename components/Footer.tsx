import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-white/5 pt-16 pb-8 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <div className="text-3xl font-display font-black tracking-tighter">
                <span className="text-gradient">3MOTION</span>
              </div>
            </Link>
            <p className="text-gray-400 mb-6 max-w-sm">
              PREMIUM CAR RENTALS
              <br />
              <span className="text-sm mt-2 block italic text-gray-500">Driven by quality. Moved by you.</span>
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Contact Us</h4>
            <ul className="space-y-3">
              <li>
                <a href="tel:+17869359125" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2">
                  <span>(786) 935-9125</span>
                </a>
              </li>
              <li>
                <a href="mailto:Reservations@3motiontv.com" className="text-gray-400 hover:text-white transition-colors break-all">
                  Reservations@3motiontv.com
                </a>
              </li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/#fleet" className="text-gray-400 hover:text-white transition-colors">
                  Our Fleet
                </Link>
              </li>
              <li>
                <a href="https://turo.com/" target="_blank" rel="noreferrer" className="text-primary-blue hover:text-white transition-colors">
                  Book on Turo
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} 3Motion Premium Car Rentals. All rights reserved.</p>
          <div className="flex space-x-1">
            <span>DRIVEN BY QUALITY.</span>
            <span className="text-primary-orange">MOVED BY YOU.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
