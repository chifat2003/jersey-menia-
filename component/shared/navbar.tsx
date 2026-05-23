"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Shirt, 
  Search, 
  ShoppingBag, 
  Menu, 
  X, 
  Heart
} from "lucide-react";
import ThemeToggle from "./theme-toggle";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Jerseys", href: "/jerseys" },
  { label: "Teams", href: "/teams" },
  { label: "Customize", href: "/customize" },
  { label: "About", href: "/about" },
];

const Navbar = () => {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  
  // Dummy interactive states to make the UI feel alive and premium
  const [cartCount, setCartCount] = useState(3);
  const [wishlistCount, setWishlistCount] = useState(2);

  // Monitor scroll position to apply glassmorphic background
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on path change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsSearchOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-500 ${
        isScrolled
          ? "backdrop-blur-md bg-white/75 dark:bg-zinc-950/75 border-b border-zinc-200/50 dark:border-zinc-800/50 shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          
          {/* Logo Section */}
          <Link 
            href="/" 
            className="flex items-center gap-2 group focus:outline-none"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-orange-500 to-red-600 text-white shadow-md shadow-orange-500/20 group-hover:scale-105 transition-transform duration-300">
              <Shirt className="w-5.5 h-5.5" />
              <div className="absolute -inset-0.5 bg-gradient-to-tr from-orange-500 to-red-600 rounded-xl blur opacity-30 group-hover:opacity-60 transition-opacity duration-300 -z-10" />
            </div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-zinc-900 to-zinc-700 dark:from-white dark:to-zinc-300 bg-clip-text text-transparent group-hover:from-orange-500 group-hover:to-red-600 transition-all duration-300">
              Jersey<span className="text-orange-500">Mania</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors duration-300 rounded-lg hover:bg-zinc-100/55 dark:hover:bg-zinc-900/55 ${
                    isActive 
                      ? "text-orange-500 dark:text-orange-400 font-semibold" 
                      : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-1.5 left-4 right-4 h-0.5 bg-orange-500 rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action Icons Section */}
          <div className="flex items-center gap-1.5 sm:gap-3">
            
            {/* Search Bar - Expandable */}
            <div className="relative flex items-center">
              {isSearchOpen ? (
                <div className="absolute right-0 flex items-center bg-zinc-100 dark:bg-zinc-900 rounded-full border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 shadow-inner w-64 animate-in fade-in slide-in-from-right-4 duration-300">
                  <input
                    type="text"
                    placeholder="Search jerseys, teams..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full text-xs bg-transparent border-none outline-none text-zinc-900 dark:text-white placeholder-zinc-400 focus:ring-0"
                    autoFocus
                  />
                  <button 
                    onClick={() => setIsSearchOpen(false)}
                    className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setIsSearchOpen(true)}
                  className="p-2 text-zinc-600 hover:text-orange-500 dark:text-zinc-300 dark:hover:text-orange-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-full transition-all duration-300"
                  aria-label="Search"
                >
                  <Search className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Wishlist Icon */}
            <button
              onClick={() => setWishlistCount(prev => prev + 1)}
              className="relative p-2 text-zinc-600 hover:text-rose-500 dark:text-zinc-300 dark:hover:text-rose-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-full transition-all duration-300 group"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[9px] font-bold text-white ring-2 ring-white dark:ring-zinc-950 animate-pulse">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Icon */}
            <button
              onClick={() => setCartCount(prev => prev + 1)}
              className="relative p-2 text-zinc-600 hover:text-orange-500 dark:text-zinc-300 dark:hover:text-orange-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-full transition-all duration-300 group"
              aria-label="Cart"
            >
              <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-[9px] font-bold text-white ring-2 ring-white dark:ring-zinc-950">
                  {cartCount}
                </span>
              )}
            </button>

            <ThemeToggle />

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-zinc-600 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-xl md:hidden transition-all duration-300"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 animate-in spin-in-90 duration-200" />
              ) : (
                <Menu className="w-6 h-6 animate-in fade-in duration-200" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 w-full bg-white/95 dark:bg-zinc-950/95 backdrop-blur-lg border-b border-zinc-200 dark:border-zinc-800 py-6 px-4 shadow-xl animate-in slide-in-from-top-4 duration-300 ease-out z-40">
          
          {/* Mobile Search */}
          <div className="relative mb-6">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Search jerseys, teams..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-zinc-50 dark:bg-zinc-900/50 rounded-xl border border-zinc-200/80 dark:border-zinc-800/80 text-zinc-950 dark:text-white focus:outline-none focus:border-orange-500 dark:focus:border-orange-500 transition-colors"
            />
          </div>

          {/* Navigation Links */}
          <div className="flex flex-col gap-1.5 mb-6">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    isActive 
                      ? "bg-orange-50 dark:bg-orange-950/30 text-orange-600 dark:text-orange-400 font-semibold" 
                      : "text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white hover:bg-zinc-50 dark:hover:bg-zinc-900/50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;