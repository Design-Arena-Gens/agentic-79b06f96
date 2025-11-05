"use client";

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white shadow-2xl">
      <div className="container mx-auto px-6 py-8">
        <div className="text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-3 tracking-tight">
            Promechi
          </h1>
          <p className="text-slate-300 text-lg md:text-xl font-light tracking-wide">
            Equipamiento Médico de Alta Especialidad
          </p>
          <div className="mt-6 w-24 h-1 bg-gradient-to-r from-transparent via-blue-400 to-transparent mx-auto"></div>
        </div>
      </div>
    </header>
  );
}
