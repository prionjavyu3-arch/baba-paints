export default function Hero() {
  return (
    <section className="relative w-full h-[60vh] flex flex-col items-center justify-center text-center p-6 bg-gradient-to-b from-slate-900 to-slate-950 border-b border-slate-800">
      <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-4">
        Baba <span className="text-amber-500">Paints</span> & Hardware
      </h1>
      <p className="text-slate-400 text-lg mb-8 max-w-xl">
        Premium quality paints, waterproofing solutions, and expert hardware guidance. 
        Transform your home today with our wide range of shades.
      </p>
      <div className="flex gap-4">
        <button className="bg-amber-500 text-black px-8 py-3 rounded-lg font-bold hover:bg-amber-400 transition">
          View All Products
        </button>
        <button className="border border-slate-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-slate-800 transition">
          Contact Store
        </button>
      </div>
    </section>
  );
}