import Link from "next/link";
import { GraduationCap, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-purdue-black text-gray-400 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <GraduationCap className="h-8 w-8 text-purdue-gold" />
              <div>
                <span className="text-xl font-bold text-purdue-gold">Boiler</span>
                <span className="text-xl font-bold text-white">Market</span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed max-w-md">
              The marketplace built by Boilermakers, for Boilermakers. Buy and sell
              everything you need as you transition in and out of campus life at
              Purdue University.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Explore
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/listings" className="hover:text-purdue-gold transition-colors">
                  Browse Listings
                </Link>
              </li>
              <li>
                <Link href="/sell" className="hover:text-purdue-gold transition-colors">
                  Sell an Item
                </Link>
              </li>
              <li>
                <Link href="/listings?category=Free+Stuff" className="hover:text-purdue-gold transition-colors">
                  Free Stuff
                </Link>
              </li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Info
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <span className="hover:text-purdue-gold transition-colors cursor-pointer">
                  Safety Tips
                </span>
              </li>
              <li>
                <span className="hover:text-purdue-gold transition-colors cursor-pointer">
                  FAQ
                </span>
              </li>
              <li>
                <span className="hover:text-purdue-gold transition-colors cursor-pointer">
                  Contact Us
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs">
            © {new Date().getFullYear()} BoilerMarket. Not affiliated with Purdue University.
          </p>
          <p className="text-xs flex items-center gap-1">
            Made with <Heart className="h-3 w-3 text-red-500 fill-red-500" /> in West Lafayette, IN
          </p>
        </div>
      </div>
    </footer>
  );
}
