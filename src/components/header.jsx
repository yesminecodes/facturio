import logo from '../assets/facturio.png'
import { Link } from 'react-router-dom'

export default function Header({ isLoggedIn = true }) {
    const navLinks = [
        { label: 'Accueil', url: '/' },
        { label: 'Fonctionnalités', url: '#features', isAnchor: true },
        { label: 'Contact', url: '#footer', isAnchor: true }
    ]

    const handleAnchorClick = (e, anchor) => {
        e.preventDefault()
        document.querySelector(anchor)?.scrollIntoView({ behavior: 'smooth' })
    }

    const linkClass =
        'relative text-[#2C3E50] transition-colors hover:text-[#2C3E50] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#2C3E50] after:transition-all hover:after:w-full'

    return (
        <header className="fixed top-0 left-0 w-full flex items-center h-[80px] px-8 md:px-20 bg-white/80 backdrop-blur-md z-[1000] border-b border-gray-100 transition-all">
            <Link to="/" className="flex items-center group">
                <img
                    src={logo}
                    alt="Logo"
                    className="h-10 w-10 transition-transform group-hover:scale-105"
                />
                <h3
                    className="text-[#2C3E50] font-bold text-[24px] ml-3 tracking-tighter"
                    style={{ fontFamily: 'Instrument Sans' }}
                >
                    Facturio
                </h3>
            </Link>

            <nav className="ml-auto flex items-center gap-10">
                <ul
                    className="hidden md:flex gap-10 text-[15px] font-semibold text-gray-500 m-0 p-0"
                    style={{ fontFamily: 'Inter' }}
                >
                    {navLinks.map((item, i) => (
                        <li key={i}>
                            {item.isAnchor ? (
                                <a
                                    href={item.url}
                                    onClick={(e) => handleAnchorClick(e, item.url)}
                                    className={linkClass}
                                >
                                    {item.label}
                                </a>
                            ) : (
                                <Link to={item.url} className={linkClass}>
                                    {item.label}
                                </Link>
                            )}
                        </li>
                    ))}
                </ul>

                <div className="flex items-center border-l border-gray-200 pl-10 ml-2">
                    {!isLoggedIn ? (
                        <Link
                            to="/signin"
                            className="bg-[#2C3E50] text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-[#2C3E50]/20 hover:bg-[#1a252f] transition-all active:scale-95"
                        >
                            Connexion
                        </Link>
                    ) : (
                        <section>
                            <div className="hidden sm:block text-left">
                                <p className="text-xs font-bold text-[#2C3E50] leading-tight">
                                    Ghodhbane Yesmine
                                </p>
                                <p className="text-[10px] text-gray-400 font-medium">
                                    Connecté
                                </p>
                            </div>
                        </section>
                    )}
                </div>
            </nav>
        </header>
    )
}
