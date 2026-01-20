import logo from '../assets/facturio.png';
import connexion from '../assets/connexion.jpg';
import { Link } from 'react-router-dom';

export default function Signup() {
    return (
        <div className="flex min-h-screen bg-white-50">
            <div className="flex flex-col justify-center flex-1 px-8 py-12 sm:px-12 lg:flex-none lg:px-24 xl:px-32">
                <div className="w-full max-w-sm mx-auto">
                    <div className="flex items-center">
                        <img src={logo} alt="Logo" className="h-20 w-20" />
                        <h3 className="text-[#2C3E50] font-bold text-[40px]" style={{ letterSpacing: '-0.5px', fontFamily: 'Instrument Sans' }}>
                            Facturio
                        </h3>
                    </div>
                    <h2 className="text-[25px] text-gray-500 tracking-tight" style={{ fontFamily: 'Inter'}}>
                        Content de vous revoir
                    </h2>
                    <div className="mt-10" style={{ fontFamily: 'Inter'}}>
                        <form className="space-y-6">
                            <div>
                                <label htmlFor="nom" className="block text-sm font-semibold text-gray-700">Nom</label>
                                <input
                                    type="text"
                                    id="nom"
                                    placeholder="nom"
                                    className="text-black mt-2 block w-full px-4 py-3 border border-gray-200 rounded-2xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#2C3E50] focus:border-transparent outline-none transition-all duration-200 shadow-sm"
                                />
                            </div>

                            <div>
                                <label htmlFor="prenom" className="block text-sm font-semibold text-gray-700">Prénom</label>
                                <input
                                    type="text"
                                    id="prenom"
                                    placeholder="prénom"
                                    className="text-black mt-2 block w-full px-4 py-3 border border-gray-200 rounded-2xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#2C3E50] focus:border-transparent outline-none transition-all duration-200 shadow-sm"
                                />
                            </div>

                            <div>
                                <label htmlFor="type" className="block text-sm font-semibold text-gray-700">Type d'activité</label>
                                <input
                                    type="text"
                                    id="type"
                                    placeholder="(entrepreriat, freelance, ..)"
                                    className="text-black mt-2 block w-full px-4 py-3 border border-gray-200 rounded-2xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#2C3E50] focus:border-transparent outline-none transition-all duration-200 shadow-sm"
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-semibold text-gray-700">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    placeholder="nom@entreprise.fr"
                                    className="text-black mt-2 block w-full px-4 py-3 border border-gray-200 rounded-2xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#2C3E50] focus:border-transparent outline-none transition-all duration-200 shadow-sm"
                                />
                            </div>

                            <div>
                                <label htmlFor="password" className="block text-sm font-semibold text-gray-700">Mot de passe</label>
                                <input
                                    type="password"
                                    id="password"
                                    placeholder="••••••••"
                                    className="text-black mt-2 block w-full px-4 py-3 border border-gray-200 rounded-2xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#2C3E50] focus:border-transparent outline-none transition-all duration-200 shadow-sm"
                                />
                            </div>
                            <br />
                            <Link to="/sigin">
                            <button
                                type="submit"
                                className="w-full py-3 text-sm font-bold text-white bg-[#2C3E50] rounded-2xl hover: active:scale-[0.97] transition-all duration-200 shadow-lg" >
                                S'inscrire
                            </button>
                            </Link>
                        </form>

                        <div className="mt-6 text-center">
                            <p className="text-sm text-gray-500">
                                Vous avez déjà un compte?
                                <Link to="/signin" className="ml-1 font-semibold text-[#2C3E50]">
                                    Connectez-vous
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="relative flex-1 hidden lg:block">
                <img
                    className="absolute inset-0 w-full h-full object-cover"
                    src={connexion}
                    alt="Background"
                />
            </div>
        </div>
    );
}
