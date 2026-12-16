import React, { useState } from "react";

const SLIDES = [
  {
    id: 1,
    badge: "CHACAO • SEGURIDAD VIAL",
    title: "DESPLÁZATE SEGURO",
    subtitle: "Cuida tu vida",
  },
  {
    id: 2,
    badge: "POLICÍA MUNICIPAL DE CHACAO",
    title: "INTRANET INSTITUCIONAL",
    subtitle: "Portal de servicios internos",
  },
  {
    id: 3,
    badge: "TALENTO HUMANO",
    title: "AUTOGESTIÓN DEL PERSONAL",
    subtitle: "Expediente, constancias y solicitudes",
  },
  {
    id: 4,
    badge: "PREVENCIÓN VIAL",
    title: "CONCIENCIA EN LA VÍA",
    subtitle: "Respeto y seguridad ciudadana",
  },
];

export default function HomePage({ onGoTalentoHumano }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const activeSlide = SLIDES[currentSlide];

  return (
    <div className="min-h-screen w-full bg-[#14181f] text-white flex flex-col font-sans">
      {/* Barra superior */}
      <header className="bg-[#0c1424] px-6 py-2.5 flex items-center justify-between border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <span className="w-7 h-7 rounded-full bg-blue-700 inline-flex items-center justify-center text-[11px] font-bold">
            PMC
          </span>
          <strong className="text-[13px] tracking-wider">POLICÍA DE CHACAO</strong>
        </div>

        <nav className="flex gap-5 text-[13px] items-center">
          <button
            type="button"
            onClick={() => onGoTalentoHumano && onGoTalentoHumano()}
            className="bg-transparent border-0 text-white cursor-pointer font-semibold px-1.5 py-1 hover:text-blue-400 transition-colors"
          >
            Talento Humano
          </button>
        </nav>
      </header>

      {/* Banner central */}
      <main className="flex-1 flex items-center justify-center p-7 bg-[radial-gradient(circle_at_top,rgba(30,58,138,0.28),rgba(15,23,42,0.92))]">
        <div className="w-full max-w-[740px] min-h-[390px] rounded-3xl bg-gradient-to-br from-gray-900 via-gray-800 to-slate-900 border border-white/10 shadow-2xl p-7 flex flex-col justify-between">
          <div className="flex justify-between items-center">
            <span className="text-xs opacity-85">{activeSlide.badge}</span>
            <span className="text-[11px] font-bold bg-orange-500 text-gray-900 px-2.5 py-1 rounded-md">
              CHACAO
            </span>
          </div>

          <div className="text-center my-6">
            <h1 className="m-0 text-3xl sm:text-5xl font-black tracking-wide uppercase">
              {activeSlide.title}
            </h1>
            <p className="mt-2 text-lg italic opacity-90">{activeSlide.subtitle}</p>
          </div>

          <div className="flex justify-center gap-2 mb-3">
            {SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setCurrentSlide(idx)}
                className={`w-6 h-6 rounded-full border-0 cursor-pointer text-[11px] font-bold transition-colors ${
                  currentSlide === idx
                    ? "bg-white text-slate-900"
                    : "bg-white/25 text-white hover:bg-white/40"
                }`}
              >
                {slide.id}
              </button>
            ))}
          </div>

          <div className="flex justify-between items-center text-[11px] opacity-75 border-t border-white/10 pt-3">
            <span>@policiachacao • @alcaldiachacao</span>
            <button
              type="button"
              onClick={() => onGoTalentoHumano && onGoTalentoHumano()}
              className="bg-blue-600 hover:bg-blue-500 text-white border-0 rounded-md px-3 py-1.5 text-xs font-semibold cursor-pointer transition-colors"
            >
              Ir a Talento Humano →
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}