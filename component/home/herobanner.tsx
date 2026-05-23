"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShoppingBag, Sparkles, ShieldCheck, Truck, RotateCcw } from "lucide-react";

export default function HeroBanner() {
  const [imageError, setImageError] = useState(false);
  return (
    <section className="relative overflow-hidden bg-zinc-50 dark:bg-black py-20 lg:py-32 flex items-center min-h-[85vh]">
      
      {/* Decorative Neon Mesh Background Glows */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 rounded-full bg-orange-500/10 dark:bg-orange-500/20 blur-3xl -z-10 animate-pulse duration-4000" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full bg-red-500/10 dark:bg-red-600/10 blur-3xl -z-10 animate-pulse duration-3000" />
      
      {/* Background grid lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] dark:bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] -z-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & Actions */}
          <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-800">
            
            {/* New Arrival Badge */}
            <div className="inline-flex items-center justify-center lg:justify-start">
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-orange-100 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400 border border-orange-200/50 dark:border-orange-500/20 shadow-sm animate-bounce">
                <Sparkles className="w-3.5 h-3.5" />
                <span>NEW ARRIVALS — MATCHDAY KITS</span>
              </span>
            </div>

            {/* Typography Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-zinc-950 dark:text-white leading-[1.1]">
                Wear the Glory.<br />
                <span className="bg-gradient-to-r from-orange-500 via-orange-600 to-red-600 bg-clip-text text-transparent">
                  Rule the Pitch.
                </span>
              </h1>
              <p className="max-w-xl mx-auto lg:mx-0 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Engineered for performance, designed for champions. Experience ultimate comfort on and off the field with our premium, breathable mesh fabrics. Customize with your name and number.
              </p>
            </div>

            {/* Call To Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                href="/jerseys"
                className="group flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white px-8 py-4 rounded-2xl text-base font-bold shadow-lg shadow-orange-500/15 hover:shadow-orange-500/35 active:scale-98 transition-all duration-300"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>Shop Kits</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link
                href="/customize"
                className="flex items-center justify-center gap-2 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 hover:border-orange-500 dark:hover:border-orange-500 text-zinc-800 dark:text-zinc-200 hover:text-orange-500 dark:hover:text-orange-400 px-8 py-4 rounded-2xl text-base font-bold shadow-sm active:scale-98 transition-all duration-300"
              >
                <Sparkles className="w-5 h-5 text-orange-500" />
                <span>Design Lab</span>
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="pt-8 border-t border-zinc-200/60 dark:border-zinc-800/40 grid grid-cols-3 gap-4">
              <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-1">
                <div className="p-2 bg-orange-100 dark:bg-zinc-900 rounded-xl text-orange-500">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <span className="text-xs sm:text-sm font-bold text-zinc-950 dark:text-white">Authentic Gear</span>
                <span className="text-[10px] sm:text-xs text-zinc-500 dark:text-zinc-500">100% official quality</span>
              </div>

              <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-1">
                <div className="p-2 bg-orange-100 dark:bg-zinc-900 rounded-xl text-orange-500">
                  <Truck className="w-5 h-5" />
                </div>
                <span className="text-xs sm:text-sm font-bold text-zinc-950 dark:text-white">Free Shipping</span>
                <span className="text-[10px] sm:text-xs text-zinc-500 dark:text-zinc-500">On orders over $75</span>
              </div>

              <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-1">
                <div className="p-2 bg-orange-100 dark:bg-zinc-900 rounded-xl text-orange-500">
                  <RotateCcw className="w-5 h-5" />
                </div>
                <span className="text-xs sm:text-sm font-bold text-zinc-950 dark:text-white">Easy Returns</span>
                <span className="text-[10px] sm:text-xs text-zinc-500 dark:text-zinc-500">30-day return policy</span>
              </div>
            </div>

          </div>

          {/* Right Column: Floating 3D Jersey Visual */}
          <div className="lg:col-span-5 flex justify-center items-center relative animate-in fade-in slide-in-from-right-8 duration-1000">
            
            {/* Ambient Background Circle Glow for depth */}
            <div className="absolute w-[80%] h-[80%] rounded-full bg-gradient-to-tr from-orange-500 to-red-600 opacity-20 dark:opacity-30 blur-3xl -z-10 animate-pulse duration-5000" />

            {/* Glassmorphic 3D Card Container */}
            <div className="relative w-full max-w-[420px] backdrop-blur-md bg-white/40 dark:bg-zinc-900/40 border border-zinc-200/50 dark:border-zinc-800/40 rounded-[32px] p-6 shadow-2xl hover:scale-[1.02] hover:-rotate-1 transition-all duration-500 group">
              
              {/* Product Visual */}
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-zinc-100/50 dark:bg-zinc-950/60 border border-zinc-200/20 dark:border-zinc-800/20 flex items-center justify-center p-4">
                {imageError ? (
                  <svg 
                    viewBox="0 0 400 400" 
                    className="w-[85%] h-[85%] text-orange-500 drop-shadow-[0_15px_30px_rgba(249,115,22,0.25)] group-hover:scale-105 group-hover:-rotate-3 transition-transform duration-700"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <linearGradient id="jerseyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f97316" />
                        <stop offset="100%" stopColor="#dc2626" />
                      </linearGradient>
                      <linearGradient id="collarGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#18181b" />
                        <stop offset="100%" stopColor="#27272a" />
                      </linearGradient>
                    </defs>
                    {/* Jersey Body Path */}
                    <path 
                      d="M 120 70 L 280 70 L 330 150 L 290 170 L 275 130 L 275 330 L 125 330 L 125 130 L 110 170 L 70 150 Z" 
                      fill="url(#jerseyGrad)" 
                      stroke="#f97316"
                      strokeWidth="2"
                    />
                    {/* Dark Sleeves Details */}
                    <path d="M 120 70 L 95 110 L 110 120 L 125 90 Z" fill="#18181b" />
                    <path d="M 280 70 L 305 110 L 290 120 L 275 90 Z" fill="#18181b" />
                    {/* Neck Collar */}
                    <path d="M 170 70 C 180 90, 220 90, 230 70 Z" fill="url(#collarGrad)" />
                    {/* Side panel stripes */}
                    <path d="M 125 160 L 135 160 L 135 330 L 125 330 Z" fill="#18181b" opacity="0.4" />
                    <path d="M 265 160 L 275 160 L 275 330 L 265 330 Z" fill="#18181b" opacity="0.4" />
                    {/* Chest Shield Emblem */}
                    <path d="M 225 120 C 225 110, 235 105, 235 105 C 235 105, 245 110, 245 120 C 245 132, 235 138, 235 138 C 235 138, 225 132, 225 120 Z" fill="#e4e4e7" stroke="#18181b" strokeWidth="1" />
                    <polygon points="235,112 238,120 246,120 240,125 242,133 235,128 228,133 230,125 224,120 232,120" fill="#f97316" />
                    {/* Chest Branding Brand Name */}
                    <text x="200" y="180" fontFamily="sans-serif" fontSize="24" fontWeight="900" fill="#18181b" textAnchor="middle" letterSpacing="2">ADRENALINE</text>
                    <text x="200" y="200" fontFamily="sans-serif" fontSize="14" fontWeight="700" fill="#e4e4e7" textAnchor="middle" letterSpacing="1">SPORTS</text>
                    {/* Center Stripes (Vertical Design) */}
                    <path d="M 195 215 L 205 215 L 205 320 L 195 320 Z" fill="#18181b" opacity="0.2" />
                    <path d="M 180 225 L 190 225 L 190 310 L 180 310 Z" fill="#18181b" opacity="0.2" />
                    <path d="M 210 225 L 220 225 L 220 310 L 210 310 Z" fill="#18181b" opacity="0.2" />
                  </svg>
                ) : (
                  <img
                    src="/hero-jersey.png"
                    alt="Jersey Mania Premium Match Kit"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-contain filter drop-shadow-[0_20px_40px_rgba(249,115,22,0.15)] group-hover:scale-105 group-hover:-rotate-3 transition-all duration-700"
                  />
                )}
                
                {/* Visual Glow Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Product Info Overlays */}
              <div className="mt-6 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-zinc-950 dark:text-white group-hover:text-orange-500 transition-colors">ADRENALINE kit 26</h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">Orange & Dark Charcoal</p>
                </div>
                <div className="text-right">
                  <span className="text-sm font-semibold text-zinc-500 dark:text-zinc-500 line-through">$89.00</span>
                  <p className="text-lg font-extrabold text-orange-500">$74.99</p>
                </div>
              </div>

              {/* Dynamic specs tags overlaying the card */}
              <span className="absolute -top-3 -right-3 px-3 py-1 text-[10px] font-extrabold tracking-wider bg-zinc-900 dark:bg-white text-white dark:text-black rounded-lg shadow-md uppercase">
                Dri-FIT Tech
              </span>
              
              <span className="absolute bottom-28 -left-3 px-3 py-1 text-[10px] font-extrabold tracking-wider bg-orange-500 text-white rounded-lg shadow-md uppercase">
                Championship Grade
              </span>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
