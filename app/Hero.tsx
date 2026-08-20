"use client";

import React, { useState } from "react";

interface Product {
  id: number;
  name: string;
  category: string;
  rating: string;
  price1L: number;
  price20L: number;
  image: string;
  desc: string;
  coverage: string;
  finish: string;
  washable: string;
  shades: string[];
}

const products: Product[] = [
  {
    id: 1,
    name: "Luxury Interior Emulsion Paint",
    category: "Interior Paints",
    rating: "4.9 ★ (140+ Reviews)",
    price1L: 450,
    price20L: 8200,
    image: "🎨",
    desc: "Rich velvet finish, washable, stain resistant & long-lasting shine. Best suited for living rooms and bedrooms.",
    coverage: "130 - 150 sq.ft / Litre / 2 Coats",
    finish: "Smooth Sheen / Velvet",
    washable: "100% Washable & Scrub Resistant",
    shades: ["#F5F5DC", "#E0FEFE", "#FFF0F5", "#F0FFF0"],
  },
  {
    id: 2,
    name: "Weather Shield Exterior Protect",
    category: "Exterior Paints",
    rating: "4.8 ★ (98 Reviews)",
    price1L: 520,
    price20L: 9400,
    image: "🏡",
    desc: "Extreme weather & rain protection, anti-fungal wall coating. Keeps exterior walls safe for up to 10 years.",
    coverage: "55 - 60 sq.ft / Litre / 2 Coats",
    finish: "Matt / High Durability",
    washable: "Rain & Dirt Proof",
    shades: ["#D1C4E9", "#BBDEFB", "#E8F5E9", "#FFF9C4"],
  },
  {
    id: 3,
    name: "Advanced Waterproofing Primer",
    category: "Waterproofing",
    rating: "5.0 ★ (210 Reviews)",
    price1L: 600,
    price20L: 10800,
    image: "💧",
    desc: "Stops wall dampness (seelan), leaks, and fungus permanently. Apply before paint for long life.",
    coverage: "40 - 50 sq.ft / Litre",
    finish: "Clear Primer Base",
    washable: "Heavy Waterproof Seal",
    shades: ["#E0F7FA"],
  },
  {
    id: 4,
    name: "Premium Wall Putty & Smooth Finish",
    category: "Wall Preparation",
    rating: "4.7 ★ (85 Reviews)",
    price1L: 120,
    price20L: 1800,
    image: "🧱",
    desc: "Ultra-white smooth finish base coat for extra paint adhesion and cracks protection.",
    coverage: "15 - 20 sq.ft / Kg",
    finish: "Ultra White Matt",
    washable: "Base Preparation",
    shades: ["#FFFFFF"],
  },
];

export default function Hero() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<"1L" | "20L">("1L");
  const [userAddress, setUserAddress] = useState<string>("");

  const shopPhone = "919876543210";
  const shopAddress = "Main Market Road, Near City Center, Delhi NCR";

  const handleOrder = (product: Product) => {
    const price = selectedSize === "20L" ? product.price20L : product.price1L;
    const msg = `Hi Baba Paints! I want to order:\n\n*Product:* ${product.name}\n*Pack Size:* ${selectedSize}\n*Price:* ₹${price}\n*Delivery Address:* ${userAddress || "Not provided (Please ask)"}`;
    window.open(`https://wa.me/${shopPhone}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      {/* Top Banner */}
      <div className="bg-amber-500 text-black text-xs font-bold text-center py-2 px-4">
        🎉 SPECIAL OFFER: Get 10% OFF on 20L Buckets + Free Color Consultation!
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur border-b border-slate-800 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <span className="text-3xl">🖌️</span>
          <div>
            <h1 className="text-xl font-black text-amber-400">BABA PAINTS & TRADERS</h1>
            <p className="text-[10px] text-slate-400">Authorized Paint & Hardware Store</p>
          </div>
        </div>
        <a
          href={`https://wa.me/${shopPhone}`}
          target="_blank"
          className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl text-xs font-bold transition"
        >
          💬 WhatsApp
        </a>
      </header>

      {/* Hero Section */}
      <section className="text-center py-12 px-4 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 border-b border-slate-800">
        <h2 className="text-4xl md:text-6xl font-black mb-3 text-amber-400">
          Transform Your Walls Today
        </h2>
        <p className="text-slate-400 max-w-xl mx-auto text-sm">
          Click on any product to view details, coverage, shades, and order directly on WhatsApp.
        </p>
      </section>

      {/* Product Catalog */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <h3 className="text-2xl font-bold mb-6 text-white">Select Product to View Inner Details 👇</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((item) => (
            <div
              key={item.id}
              onClick={() => {
                setSelectedProduct(item);
                setSelectedSize("1L");
              }}
              className="bg-slate-900 rounded-2xl p-5 border border-slate-800 hover:border-amber-500 transition cursor-pointer group"
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{item.image}</div>
              <span className="text-[10px] text-amber-500 font-bold uppercase">{item.category}</span>
              <h4 className="text-base font-bold text-slate-100 group-hover:text-amber-400 transition">{item.name}</h4>
              <p className="text-xs text-slate-400 mt-2 line-clamp-2">{item.desc}</p>
              
              <div className="mt-4 pt-4 border-t border-slate-800 flex justify-between items-center">
                <span className="text-amber-400 font-bold text-sm">From ₹{item.price1L}</span>
                <span className="text-xs bg-amber-500/10 text-amber-400 px-2 py-1 rounded font-bold">
                  View Details →
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- INNER PART: PRODUCT DETAIL MODAL --- */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-2xl w-full p-6 md:p-8 max-h-[90vh] overflow-y-auto relative">
            
            {/* Close Button */}
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 bg-slate-800 hover:bg-slate-700 text-slate-300 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
            >
              ✕
            </button>

            {/* Modal Header */}
            <div className="flex gap-4 items-start mb-6">
              <span className="text-6xl bg-slate-950 p-4 rounded-2xl border border-slate-800">{selectedProduct.image}</span>
              <div>
                <span className="text-xs text-amber-500 font-bold uppercase tracking-wider">{selectedProduct.category}</span>
                <h3 className="text-2xl font-black text-white">{selectedProduct.name}</h3>
                <p className="text-xs text-amber-400 mt-1 font-semibold">{selectedProduct.rating}</p>
              </div>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed mb-6">{selectedProduct.desc}</p>

            {/* Inner Technical Specs */}
            <div className="grid grid-cols-2 gap-3 mb-6 bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs">
              <div>
                <span className="text-slate-500 block">Coverage Area</span>
                <strong className="text-slate-200">{selectedProduct.coverage}</strong>
              </div>
              <div>
                <span className="text-slate-500 block">Finish Type</span>
                <strong className="text-slate-200">{selectedProduct.finish}</strong>
              </div>
              <div>
                <span className="text-slate-500 block">Washability</span>
                <strong className="text-slate-200">{selectedProduct.washable}</strong>
              </div>
              <div>
                <span className="text-slate-500 block">Delivery</span>
                <strong className="text-emerald-400">2 Hours Express</strong>
              </div>
            </div>

            {/* Size Selector */}
            <div className="mb-6">
              <label className="text-xs text-slate-400 font-bold block mb-2">SELECT BUCKET SIZE:</label>
              <div className="flex gap-3">
                <button
                  onClick={() => setSelectedSize("1L")}
                  className={`flex-1 py-3 text-xs font-bold rounded-xl border transition ${
                    selectedSize === "1L"
                      ? "bg-amber-500 text-black border-amber-500"
                      : "border-slate-700 text-slate-400 hover:bg-slate-800"
                  }`}
                >
                  1 Litre Pack (₹{selectedProduct.price1L})
                </button>
                <button
                  onClick={() => setSelectedSize("20L")}
                  className={`flex-1 py-3 text-xs font-bold rounded-xl border transition ${
                    selectedSize === "20L"
                      ? "bg-amber-500 text-black border-amber-500"
                      : "border-slate-700 text-slate-400 hover:bg-slate-800"
                  }`}
                >
                  20 Litre Bucket (₹{selectedProduct.price20L})
                </button>
              </div>
            </div>

            {/* Address Input */}
            <div className="mb-6">
              <label className="text-xs text-slate-400 font-bold block mb-2">DELIVERY ADDRESS / AREA (OPTIONAL):</label>
              <input
                type="text"
                placeholder="e.g. Sector 15, Near Main Market..."
                value={userAddress}
                onChange={(e) => setUserAddress(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            {/* Order Action Button */}
            <button
              onClick={() => handleOrder(selectedProduct)}
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-black py-4 rounded-xl text-sm uppercase tracking-wider transition shadow-lg shadow-emerald-950 flex justify-center items-center gap-2"
            >
              <span>💬 Confirm Order on WhatsApp</span>
              <span className="text-amber-300">
                (₹{selectedSize === "20L" ? selectedProduct.price20L : selectedProduct.price1L})
              </span>
            </button>

          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-900 py-8 text-center text-slate-500 text-xs">
        📍 Store Location: {shopAddress} | Open Daily (8 AM - 9 PM)
      </footer>
    </div>
  );
}