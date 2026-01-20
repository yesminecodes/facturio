import { useLocation, useNavigate, Link} from "react-router-dom";

export default function Ajout() {
    const { state } = useLocation();
    const navigate = useNavigate();
    function submitbutton(e) {
        e.preventDefault();
        navigate("/document", { state: { type: type } });
    }

    const type = state?.type || "Document";

    const inputClasses =
        "text-black w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all";
    const labelClasses =
        "block text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-1 ml-1";

    return (
        <form onSubmit={submitbutton}>
        <div
            className="min-h-screen bg-white py-12 px-4"
            style={{ fontFamily: "'Inter', sans-serif" }}
        >
            <div className="max-w-4xl mx-auto mt-14 mb-6">
                <div className="bg-[#B3B3B3] rounded-xl py-6 flex justify-center shadow-sm">
                    <h3 className="text-4xl font-bold text-black">
                        {type}
                    </h3>
                </div>
            </div>
            <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl p-8 md:p-12 border border-gray-100">
                <div className="mb-10">
                    <button
                        onClick={() => navigate(-1)}
                        className="group text-sm font-bold text-white hover:text-black hover:bg-white hover:border-black transition-colors flex items-center gap-2"
                    >
                        <span className="group-hover:-translate-x-1 transition-transform">
                            ←
                        </span>
                        Retour
                    </button>
                </div>

                <section className="space-y-8">
                    <h3 className="text-2xl font-bold text-black pb-4">
                        Ajout d&apos;un produit
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-1 md:col-span-2">
                            <label className={labelClasses}>Désignation</label>
                            <input
                                type="text"
                                placeholder="Description du produit ou service"
                                className={inputClasses}
                            />
                        </div>

                        <div className="space-y-1">
                            <label className={labelClasses}>Quantité</label>
                            <input
                                type="number"
                                placeholder="0"
                                className={inputClasses}
                            />
                        </div>

                        <div className="space-y-1">
                            <label className={labelClasses}>
                                Prix unitaire (HT)
                            </label>
                            <input
                                type="text"
                                placeholder="0.000"
                                className={inputClasses}
                            />
                        </div>

                        <div className="space-y-3">
                            <div className="flex items-center justify-between px-1">
                                <label className={labelClasses}>
                                    TVA
                                </label>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input
                                        type="checkbox"
                                        className="sr-only peer"
                                        defaultChecked
                                    />
                                    <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600" />
                                </label>
                            </div>
                            <input
                                type="text"
                                placeholder="Calcul automatique"
                                className={inputClasses}
                            />
                        </div>
                        <br/>
                        <div className="space-y-1">
                            <div className="flex items-center justify-between px-1">
                                <label className={labelClasses}>remise</label>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" className="sr-only peer" defaultChecked />
                                    <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600" />
                                </label>
                            </div>

                            <input type="text" placeholder="0" className={inputClasses} />

                            <div className="flex items-center gap-6 mt-2">
                                <div className="flex items-center gap-2">
                                    <input type="radio" name="remise" />
                                    <label className={labelClasses}>Pourcentage</label>
                                </div>

                                <div className="flex items-center gap-2">
                                    <input type="radio" name="remise" />
                                    <label className={labelClasses}>Montant</label>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col md:flex-row justify-end gap-3 mt-12 pt-8 border-gray-100">
                            <button
                                type="button"
                                className="px-8 py-3 font-bold text-white hover:bg-white hover:text-black hover:border-black focus:outline-0"
                            >
                                Annuler
                            </button>

                            <button
                            type="button"
                                className="bg-[#2C3E50] text-white font-bold px-8 py-3 hover:bg-white hover:text-[#2C3E50] hover:border-[#2C3E50] focus:outline-0"
                            >
                                Ajouter à la {type}
                            </button>
                        </div>
                    </div>
                </section>

                <section className="flex items-center justify-between px-1 mt-12">
                    <div className="flex items-center justify-between w-full">
                        <table className="w-full divide-y divide-gray-200">
                            <thead className="text-gray-400">
                            <tr>
                                <th className="text-left">Désignation</th>
                                <th>Quantité</th>
                                <th>Prix Unitaire HT</th>
                                <th>Prix Total HT</th>
                                <th />
                                <th />
                            </tr>
                            </thead>

                            <tbody className="text-[15px] tracking-widest text-black" style={{letterSpacing:'0'}}>
                            <tr>
                                <td>Création de logo</td>
                                <td className="text-center">1</td>
                                <td className="text-center">900 DT</td>
                                <td className="text-center">900 DT</td>
                                <td>
                                    <button className="text-green-700 bg-green-300 border border-green-700 text-[15px] my-2 hover:text-white hover:bg-green-700">
                                        Modifier
                                    </button>
                                </td>
                                <td>
                                    <button className="text-red-700 bg-red-300 border border-red-700 text-[15px] hover:text-white hover:bg-red-700">
                                        Supprimer
                                    </button>
                                </td>
                            </tr>

                            <tr>
                                <td>Conception d&apos;un flyer</td>
                                <td className="text-center">1</td>
                                <td className="text-center">300 DT</td>
                                <td className="text-center">300 DT</td>
                                <td>
                                    <button className="text-green-700 bg-green-300 border border-green-700 text-[15px] my-2 hover:text-white hover:bg-green-700">
                                        Modifier
                                    </button>
                                </td>
                                <td>
                                    <button className="text-red-700 bg-red-300 border border-red-700 text-[15px] hover:text-white hover:bg-red-700">
                                        Supprimer
                                    </button>
                                </td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </section>
                <button
                type="submit"
                className="bg-[#2C3E50] text-white font-bold px-8 py-3 hover:bg-white hover:text-[#2C3E50] hover:border-[#2C3E50] focus:outline-0">
                    Générer la {type}   
                </button>
            </div>
        </div>
    </form>
    );
}
