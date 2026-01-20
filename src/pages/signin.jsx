import logo from '../assets/facturio.png';
import connexion from '../assets/connexion.jpg';
import { Link } from 'react-router-dom';

export default function Signin() {
    return (
        <div className="flex min-h-screen bg-white-50" style={{ fontFamily: 'Inter' }}>
            <div className="flex flex-col justify-center flex-1 px-8 py-12 sm:px-12 lg:flex-none lg:px-24 xl:px-32">
                <div className="w-full max-w-sm mx-auto">
                    <div className="flex items-center">
                        <img src={logo} alt="Logo" className="h-20 w-20" />
                        <h3 className="text-[#2C3E50] font-bold text-[40px]" style={{ letterSpacing: '-0.5px', fontFamily: 'Instrument Sans' }}>
                            Facturio
                        </h3>
                    </div>
                    <h2 className="text-[25px] text-gray-500 tracking-tight">
                        Content de vous revoir
                    </h2>
                    <div className="mt-10">
                        <form className="space-y-6">
                            <div>
                                <label htmlFor="email" className="block text-sm font-semibold text-gray-700">Email</label>
                                <input
                                    id="email"
                                    type="email"
                                    placeholder="nom@entreprise.fr"
                                    className="text-black mt-2 block w-full px-4 py-3 border border-gray-200 rounded-2xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#2C3E50] focus:border-transparent outline-none transition-all duration-200 shadow-sm"
                                />
                            </div>
                            <div>
                                <label htmlFor="password" className="block text-sm font-semibold text-gray-700">Mot de passe</label>
                                <input
                                    id="password"
                                    type="password"
                                    placeholder="••••••••"
                                    className="text-black mt-2 block w-full px-4 py-3 border border-gray-200 rounded-2xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#2C3E50] focus:border-transparent outline-none transition-all duration-200 shadow-sm"
                                />
                            </div>
                            <br/>
                            <Link to="/form">
                            <button type="submit" className="w-full py-3 text-sm font-bold text-white bg-[#2C3E50] rounded-2xl active:scale-[0.97] transition-all duration-200 shadow-lg">
                                Se connecter
                            </button>
                            </Link>
                        </form>
                        <div className="mt-6 text-center">
                            <p className="text-sm text-gray-500">
                                Nouveau ici ?
                                <a href="/signup" className="ml-1 font-semibold text-[#2C3E50]">Créer un compte gratuitement</a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="relative flex-1 hidden lg:block">
                <img src={connexion} alt="Background" className="absolute inset-0 w-full h-full object-cover" />
            </div>
        </div>
    );
}
