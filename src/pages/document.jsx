import { useState } from "react";
import { useLocation } from "react-router-dom";

export default function Default() {
  const { state } = useLocation();
  const type = state?.type || "Document";
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);

  return (
    <div className="flex flex-col items-center justify-center py-[100px]" style={{fontFamily:'Inter'}}>
      <div className="w-full max-w-xl space-y-8">
        
        <section className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl p-8 md:p-12 border border-gray-100">
          <div className="inline-flex items-center justify-center w-16 h-16 mb-6 bg-emerald-50 text-emerald-600 rounded-2xl">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          
          <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
            Votre <span className="text-[#2C3E50]">{type}</span> est prêt
          </h3>
          <p className="text-slate-500 mt-2 mb-8">Vous pouvez maintenant le télécharger ou l'imprimer.</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button className="flex items-center justify-center gap-2 px-4 py-3.5 bg-[#2C3E50] text-white rounded-xl font-semibold hover:bg-white hover:text-[#2C3E50] hover:border-[#2C3E50] focus:outline-none transition-all">
              PDF
            </button>
            <button className="flex items-center justify-center gap-2 px-4 py-3.5 bg-[#2C3E50] text-white rounded-xl font-semibold hover:bg-white hover:text-[#2C3E50] hover:border-[#2C3E50] focus:outline-none transition-all">
              Imprimer
            </button>
            <button className="flex items-center justify-center gap-2 px-4 py-3.5 bg-[#2C3E50] text-white rounded-xl font-semibold hover:bg-white hover:text-[#2C3E50] hover:border-[#2C3E50] focus:outline-none transition-all">
              JSON
            </button>
          </div>
        </section>

        <section className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl p-8 md:p-12 border border-gray-100">
          <div className="text-center">
            <h3 className="text-xl font-bold text-slate-900">Votre avis compte</h3>
            <p className="text-slate-500 text-sm mt-1">Aidez-nous à améliorer Facturio</p>
          </div>

          <div className="flex justify-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onMouseEnter={() => setHover(star)}
                onMouseLeave={() => setHover(0)}
                onClick={() => setRating(star)}
                className="focus:outline-none transition-transform active:scale-90 bg-white hover:border-none"
              >
                <span className={`text-4xl ${ (hover || rating) >= star ? "text-amber-400" : "text-slate-200" }`}>
                  ★
                </span>
              </button>
            ))}
          </div>

          <textarea
            placeholder="Laissez un commentaire..."
            className="w-full h-32 p-4 bg-slate-50 border-none rounded-2xl resize-none focus:ring-2 focus:ring-indigo-500/20 transition-all placeholder:text-slate-400"
          />

          <button
            type="submit"
            className="flex items-center justify-center gap-2 px-4 py-3.5 bg-[#2C3E50] text-white rounded-xl font-semibold hover:bg-white hover:text-[#2C3E50] hover:border-[#2C3E50] focus:outline-none transition-all"
          >
            Envoyer l'avis
          </button>
        </section>

      </div>
    </div>
  );
}