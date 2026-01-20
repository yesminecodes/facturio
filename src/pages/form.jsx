import { useState } from "react";
import {Link, useNavigate} from "react-router-dom";

export default function Form() {
    const [activeTab, setActiveTab] = useState("Facture");
    const navigate = useNavigate();
    function submitbutton(e) {
        e.preventDefault();
        navigate("/ajout", { state: { type: activeTab } });
    }
    const inputClasses = "text-black w-full px-4 py-2.5 bg-gray-50/50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-[#2C3E50]/10 focus:border-[#2C3E50] outline-none transition-all placeholder:text-gray-400";
    const labelClasses = "block text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-1 ml-1";

    return (
        <div className="py-[100px] px-[520px]">
            <div className="flex mb-5 max-w-[1000px] overflow-hidden" style={{fontFamily: "'Inter', sans-serif"}}>
                {["Facture", "Devis"].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`flex-1 py-2 text-[30px] font-bold border-none outline-none transition-colors focus:outline-0 ${
                            activeTab === tab
                                ? "bg-[#B3B3B3] text-black"
                                : "bg-[#D9D9D9] text-black"
                        }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>
            <div className="max-w-4xl mx-auto bg-white shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-gray-100 p-8 md:p-12">

                <div className="mb-10 text-center md:text-left">
                    <h1 className="text-3xl font-bold text-black tracking-tight" style={{ fontFamily: 'Instrument Sans' }}>
                        Création de document
                    </h1>
                    <p className="text-gray-500 mt-1" style={{fontFamily: "'Inter', sans-serif"}}>Remplissez les détails pour générer votre {activeTab.toLowerCase()}.</p>
                </div>

                <form className="space-y-12" style={{fontFamily: "'Inter', sans-serif"}} onSubmit={submitbutton}>
                    <section>
                        <div className="flex items-center gap-4 mb-6">
                            <h3 className="text-[25px] font-bold text-black">Société</h3>
                        </div>
                        <div className="grid gap-6">
                            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className={labelClasses}>Nom de l'entreprise</label>
                                    <input type="text" placeholder="STE Exemple" className={inputClasses} />
                                </div>
                                <div className="space-y-1">
                                    <label className={labelClasses}>Téléphone</label>
                                    <input type="text" placeholder="+21600000000" className={inputClasses} />
                                </div>
                                <div className="space-y-1 md:col-span-2">
                                    <label className={labelClasses}>Adresse</label>
                                    <input type="text" placeholder="123 Rue de la Paix" className={inputClasses} />
                                </div>
                                <div className="space-y-1">
                                    <label className={labelClasses}>Ville</label>
                                    <input type="text" placeholder="Nabeul" className={inputClasses} />
                                </div>
                                <div className="space-y-1">
                                    <label className={labelClasses}>Code postal</label>
                                    <input type="text" placeholder="1001" className={inputClasses} />
                                </div>
                                <div className="space-y-1">
                                    <label className={labelClasses}>Matricule fiscale</label>
                                    <input type="text" placeholder="12345-56789" className={inputClasses} />
                                </div>
                                <div className="text-gray-400">
                                    <label className={labelClasses}>Logo de l'entreprise</label>
                                    <div className={ "w-full px-4 py-2.5 bg-gray-50/50 border border-gray-200 rounded-xl" }>
                                        <input type="file" accept="image/*" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section>
                        <div className="flex items-center gap-4 mb-6">
                            <h3 className="text-[25px] font-bold text-black">Client</h3>
                        </div>
                        <div className="grid gap-6">
                            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className={labelClasses}>Nom du client</label>
                                    <input type="text" placeholder="Mouhamed" className={inputClasses} />
                                </div>
                                <div className="space-y-1">
                                    <label className={labelClasses}>Téléphone</label>
                                    <input type="text" placeholder="+21600000000" className={inputClasses} />
                                </div>
                                <div className="space-y-1 md:col-span-2">
                                    <label className={labelClasses}>Adresse</label>
                                    <input type="text" placeholder="123 Rue de la Paix" className={inputClasses} />
                                </div>
                                <div className="space-y-1">
                                    <label className={labelClasses}>Ville</label>
                                    <input type="text" placeholder="Nabeul" className={inputClasses} />
                                </div>
                                <div className="space-y-1">
                                    <label className={labelClasses}>Code postal</label>
                                    <input type="text" placeholder="1001" className={inputClasses} />
                                </div>
                                <div className="space-y-1">
                                    <label className={labelClasses}>Matricule fiscale</label>
                                    <input type="text" placeholder="12345-56789" className={inputClasses} />
                                </div>
                            </div>
                        </div>
                    </section>
                    {activeTab === "Facture" ? (
                        <section>
                            <div className="flex items-center gap-4 mb-6">
                                    <h3 className="text-[25px] font-bold text-black">Facture</h3>
                            </div>
                            <div className="grid gap-6">
                                <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className={labelClasses}>Numéro de facture</label>
                                        <input type="text" placeholder="FA-XXX" className={inputClasses} />
                                    </div>
                                    <div className="space-y-1">
                                        <label className={labelClasses}>Date de facture</label>
                                        <input type="date" className={inputClasses}/>
                                    </div>
                                    <div className="space-y-1 md:col-span-2">
                                        <label className={labelClasses}>Date d’échéance</label>
                                        <input type="date" className={inputClasses} />
                                    </div>
                                    <div className="space-y-1 md:col-span-2">
                                        <label className={labelClasses}>Date de livraison</label>
                                        <input type="date" className={inputClasses} />
                                    </div>
                                </div>
                            </div>
                        </section>
                    ) : (
                        <section>
                            <div className="flex items-center gap-4 mb-6">
                                <h3 className="text-[25px] font-bold text-black">Devis</h3>
                                </div>
                            <div className="grid gap-6">
                                <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className={labelClasses}>Numéro de devis</label>
                                        <input type="text" placeholder="DEV-XXX" className={inputClasses} />
                                    </div>
                                    <div className="space-y-1">
                                        <label className={labelClasses}>Date du devis</label>
                                        <input type="date" className={inputClasses} />
                                    </div>
                                </div>
                            </div>
                        </section>
                    )}

                    <div className="flex flex-col md:flex-row justify-end gap-3 mt-12 pt-8 border-t border-gray-100">
                        <button
                            type="button"
                            className="px-8 py-3 font-bold text-white hover:border-black focus:outline-0 hover:bg-white hover:text-black "
                        >
                            Annuler
                        </button>

                        <button
                            type="submit"
                            className="bg-[#2C3E50] text-white font-bold px-8 py-3 hover:bg-white hover:text-[#2C3E50] hover:border-[#2C3E50] focus:outline-0"
                        >
                            Envoyer
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}