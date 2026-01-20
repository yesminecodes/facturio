import hero from '../assets/hero.jpg'
import card1 from '../assets/card 5.jpg'
import card2 from '../assets/card 6.webp'
import card3 from '../assets/card 7.jpg'
import avis from '../assets/avis.png'
import user from '../assets/user.webp'
import { Link } from 'react-router-dom'

export default function Acceuil() {
    const features = [
        {
            title: 'Création rapide',
            desc: 'Créez vos devis et factures en seulement quelques clics.'
        },
        {
            title: 'Calcul automatique',
            desc: 'TVA, remise et totaux calculés en temps réel.'
        },
        {
            title: 'Export PDF',
            desc: 'Téléchargez ou imprimez vos documents facilement.'
        },
        {
            title: 'Sauvegarde locale',
            desc: 'Conservez vos factures en toute sécurité.'
        }
    ]

    const how = [
        {
            title: 'Saisissez vos informations',
            desc: 'Renseignez les informations de votre entreprise et de votre client à l’aide d’un formulaire simple et rapide.',
            img: card1
        },
        {
            title: 'Ajoutez vos produits / services',
            desc: 'Ajoutez vos lignes, les calculs se font automatiquement.',
            img: card2
        },
        {
            title: 'Générez et exportez votre facture',
            desc: 'Téléchargez votre facture en PDF ou sauvegardez-la.',
            img: card3
        }
    ]

    const temoignages = [
        { name: 'Sarah M.', role: 'Freelance', text: '“Une application simple et efficace. Je crée mes factures en quelques minutes.”' },
        { name: 'Amine K.', role: 'Entrepreneur', text: '“Les calculs automatiques m’ont fait gagner énormément de temps.”' },
        { name: 'Nour B.', role: 'Auto-entrepreneure', text: '“Interface claire et intuitive, exactement ce dont j’avais besoin.”' }
    ]

    return (
        <section className="relative z-10 bg-white" id="acceuil" style={{ fontFamily: 'Inter' }}>
            <div className="max-w-7xl mx-auto flex items-center justify-between pt-40 pb-32 px-6 gap-16">
                <div className="flex-1">
                    <h1 className="text-7xl lg:text-[88px] font-black text-slate-900 leading-[0.95] tracking-[-4px]">
                        Créez vos devis et factures en{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
              toute simplicité
            </span>
                    </h1>
                    <p className="text-2xl text-slate-500 mt-10 mb-12 font-medium max-w-[600px] leading-relaxed">
                        Une solution rapide et professionnelle pour votre facturation.
                    </p>
                    <Link to="/signin">
                        <button className="text-white px-10 py-5 text-lg font-bold rounded-2xl shadow-xl hover:bg-indigo-600 hover:-translate-y-1 transition-all duration-300 focus:outline-0">
                            Créer un document
                        </button>
                    </Link>
                </div>
                <div className="relative">
                    <img
                        src={hero}
                        alt="Hero"
                        className="w-[670px] h-[500px] rounded-[3rem] shadow-2xl ring-1 ring-slate-200"
                    />
                </div>
            </div>

            <div className="scroll-mt-32 text-center px-8 py-32" id="features">
                <h2 className="text-5xl font-black mb-20 text-slate-900 tracking-tight">
                    Pourquoi choisir Facturio ?
                </h2>
                <div className="flex justify-center gap-8 flex-wrap max-w-7xl mx-auto">
                    {features.map((f, i) => (
                        <div
                            key={i}
                            className="group bg-slate-50 w-72 min-h-[220px] px-8 py-10 rounded-[2.5rem] border border-slate-100 cursor-pointer hover:bg-white hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-100 transition-all duration-500"
                        >
                            <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 group-hover:bg-indigo-500 transition-colors duration-500">
                <span className="text-indigo-600 group-hover:text-white font-bold text-xl">
                  {i + 1}
                </span>
                            </div>
                            <h3 className="text-xl font-extrabold mb-3 text-slate-900 group-hover:text-indigo-600 transition-colors duration-300">
                                {f.title}
                            </h3>
                            <p className="text-base text-slate-500 leading-relaxed font-medium">
                                {f.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="scroll-mt-32 text-center px-8 py-32" id="how">
                <h2 className="text-5xl font-black mb-20 text-slate-900 tracking-tight">
                    Comment ça fonctionne ?
                </h2>
                <div className="flex justify-center gap-8 flex-wrap max-w-7xl mx-auto">
                    {how.map((h, i) => (
                        <div
                            key={i}
                            className="bg-white w-[380px] rounded-[2.5rem] border border-slate-100 cursor-pointer overflow-hidden hover:-translate-y-2 hover:shadow-2xl transition-all duration-500 group"
                        >
                            <div className="overflow-hidden">
                                <img
                                    src={h.img}
                                    alt=""
                                    className="w-full h-64 object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
                                />
                            </div>
                            <div className="p-8 text-left">
                                <h3 className="text-2xl font-black mb-4 text-slate-900 group-hover:text-indigo-500 transition-colors duration-300">
                                    {h.title}
                                </h3>
                                <p className="text-slate-500 text-base leading-relaxed font-medium">
                                    {h.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="text-center bg-white pb-32">
                <h2 className="text-5xl font-black mt-24 mb-4 text-slate-900 tracking-tight">
                    Témoignages
                </h2>
                <p className="text-slate-500 mb-16 text-xl font-medium">
                    Ce que pensent nos utilisateurs
                </p>

                <div className="flex justify-center gap-8 max-w-[1200px] mx-auto px-6">
                    {temoignages.map((t, i) => (
                        <div
                            key={i}
                            className="group bg-white border border-slate-100 rounded-[2rem] p-10 w-full text-left shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
                        >
                            <h5 className="text-lg text-slate-800 font-semibold mb-10 h-20 leading-relaxed italic">
                                {t.text}
                            </h5>
                            <img src={avis} alt="Avis" className="w-24 mb-8 block" />
                            <div className="flex items-center gap-4 border-t border-slate-100 pt-6">
                                <img
                                    src={user}
                                    alt="User"
                                    className="w-12 h-12 object-cover rounded-full ring-2 ring-indigo-50"
                                />
                                <div>
                                    <h5 className="text-base font-bold text-slate-900 m-0">
                                        {t.name}
                                    </h5>
                                    <h6 className="text-sm font-medium text-slate-500 m-0">
                                        {t.role}
                                    </h6>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
