import { Facebook, Instagram, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <div className="text-[#414141] py-14 px-6 mt-4 sm:px-20 border-gray-300 bg-gray-50">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-10 sm:gap-20">
        
        {/* Branding */}
        <div className="flex-1">
          <h1 className="text-2xl sm:text-3xl font-bold text-black font-mono">
            Easy<span className='text-blue-600'>Drive</span>
          </h1>
          <p className="mt-3 text-xs sm:text-sm font-mono text-gray-600 max-w-xs">
            Drive your journey with ease. Affordable, reliable, and flexible car rental services tailored to your needs.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-2">
          <h2 className="text-base sm:text-lg font-semibold text-gray-800">Quick Links</h2>
          <Link to="/" className="text-sm hover:text-blue-600 text-gray-600 font-mono">
            Home
          </Link>
          <Link to="/allcars" className="text-sm hover:text-blue-600 text-gray-600 font-mono">
            All Cars
          </Link>
          <Link to="/bookings" className="text-sm hover:text-blue-600 text-gray-600 font-mono">
            My Bookings
          </Link>
        </div>

        {/* Social Media */}
        <div className="flex flex-col items-start sm:items-end gap-2">
          <h2 className="text-base sm:text-lg font-semibold text-gray-800 mb-1">Connect With Us</h2>
          <div className="flex gap-4">
            <a href="#" aria-label="Facebook" className="hover:text-blue-600 transition">
              <Facebook size={20} />
            </a>
            <a href="#" aria-label="Instagram" className="hover:text-pink-500 transition">
              <Instagram size={20} />
            </a>
            <a href="#" aria-label="Twitter" className="hover:text-sky-500 transition">
              <Twitter size={20} />
            </a>
          </div>
        </div>

      </div>

      {/* Bottom small note */}
      <div className="mt-10 text-center text-xs text-gray-500 font-mono">
        © {new Date().getFullYear()} EasyDrive. All rights reserved.
      </div>
    </div>
  );
};

export default Footer;
