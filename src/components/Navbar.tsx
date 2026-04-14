"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Search, Plus, User, GraduationCap } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <nav className="sticky top-0 z-50 bg-purdue-black text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <GraduationCap className="h-8 w-8 text-purdue-gold" />
            <div>
              <span className="text-xl font-bold text-purdue-gold">Boiler</span>
              <span className="text-xl font-bold text-white">Market</span>
            </div>
          </Link>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-lg mx-8">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (searchQuery.trim()) {
                  window.location.href = `/listings?q=${encodeURIComponent(searchQuery)}`;
                }
              }}
              className="relative w-full"
            >
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search for furniture, textbooks, electronics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 
                           focus:outline-none focus:ring-2 focus:ring-purdue-gold focus:border-transparent text-sm"
              />
            </form>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/listings"
              className="text-gray-300 hover:text-purdue-gold transition-colors text-sm font-medium"
            >
              Browse
            </Link>
            <Link
              href="/sell"
              className="flex items-center gap-1.5 bg-purdue-gold text-purdue-black px-4 py-2 rounded-lg 
                         font-semibold text-sm hover:bg-gold-400 transition-colors"
            >
              <Plus className="h-4 w-4" />
              Sell Item
            </Link>
            <button className="flex items-center gap-1.5 text-gray-300 hover:text-purdue-gold transition-colors text-sm font-medium">
              <User className="h-4 w-4" />
              Sign In
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-300 hover:text-white"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-gray-800">
          <div className="px-4 py-3 space-y-3">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (searchQuery.trim()) {
                  window.location.href = `/listings?q=${encodeURIComponent(searchQuery)}`;
                  setIsOpen(false);
                }
              }}
              className="relative"
            >
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 
                           focus:outline-none focus:ring-2 focus:ring-purdue-gold text-sm"
              />
            </form>
            <Link
              href="/listings"
              onClick={() => setIsOpen(false)}
              className="block text-gray-300 hover:text-purdue-gold py-2 text-sm font-medium"
            >
              Browse All
            </Link>
            <Link
              href="/sell"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-1.5 text-purdue-gold py-2 text-sm font-semibold"
            >
              <Plus className="h-4 w-4" />
              Sell an Item
            </Link>
            <button className="flex items-center gap-1.5 text-gray-300 hover:text-purdue-gold py-2 text-sm font-medium">
              <User className="h-4 w-4" />
              Sign In
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
