import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Form() {
  const [activeTab, setActiveTab] = useState("Facture");
  const navigate = useNavigate();
  const fileToBase64 = (file) => /*transformer un fichier en texte*/
  new Promise((resolve, reject) => {
    const reader = new FileReader(); /*lire le contenu des fichiers*/
    reader.readAsDataURL(file);/*Convertit le fichier en Base64*/
    reader.onload = () => resolve(reader.result);/*La fonction retourne le Base64*/
    reader.onerror = reject;/*S’il y a un problème => la Promise échoue*/
  });


  async function submitbutton(e) { /*permet d’utiliser await à l’intérieur*/
    e.preventDefault();
    const formData = new FormData(e.target); /*lit tous les champs du formulaire*/
    const logoFile = formData.get("logo");
  const logoBase64 = logoFile
    ? await fileToBase64(logoFile) /*await=attend la conversion*/
    : null;
    const data = {
      type: activeTab,
      societe: {
        logo: logoBase64,
        nom: formData.get("soc_nom"),
        tel: formData.get("soc_tel"),
        adresse: formData.get("soc_adr"),
        ville: formData.get("soc_ville"),
        codePostal: formData.get("soc_cp"),
        matricule: formData.get("soc_mf"),
      },
      client: {
        nom: formData.get("cli_nom"),
        tel: formData.get("cli_tel"),
        adresse: formData.get("cli_adr"),
        ville: formData.get("cli_ville"),
        codePostal: formData.get("cli_cp"),
        matricule: formData.get("cli_mf"),
      },
      facture: {
        numero: formData.get("doc_num"),
        date: formData.get("doc_date"),
        echeance: formData.get("doc_ech"),
        livraison: formData.get("doc_liv"),
      },
    };

    navigate("/ajout", { state: data });
  }

  const inputClasses =
    "text-black w-full px-4 py-2.5 bg-gray-50/50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-[#2C3E50]/10 focus:border-[#2C3E50] outline-none transition-all placeholder:text-gray-400";
  const labelClasses =
    "block text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-1 ml-1";

  return (
    <div className="py-[100px] px-4 md:px-[10%] lg:px-[20%]">
      <div
        className="flex mb-5 max-w-4xl mx-auto overflow-hidden rounded-t-xl"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        {["Facture", "Devis"].map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-4 text-[24px] font-bold border-none outline-none transition-colors ${
              activeTab === tab
                ? "bg-[#B3B3B3] text-black"
                : "bg-[#D9D9D9] text-gray-600"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="max-w-4xl mx-auto bg-white shadow-2xl border border-gray-100 p-8 md:p-12 rounded-b-xl">
        <div className="mb-10 text-center md:text-left">
          <h1 className="text-3xl font-bold text-black tracking-tight">
            Création de document
          </h1>
          <p className="text-gray-500 mt-1">
            Remplissez les détails pour générer votre {activeTab.toLowerCase()}.
          </p>
        </div>

        <form
          className="space-y-12"
          onSubmit={submitbutton}
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          <section>
            <h3 className="text-[25px] font-bold text-black mb-6">Société</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className={labelClasses}>Logo de l'entreprise</label>
                <input
                name="logo"
                  type="file"
                  accept="image/*"
                  className={inputClasses}
                />
              </div>
              <div className="space-y-1">
                <label className={labelClasses}>Nom de l'entreprise</label>
                <input
                  name="soc_nom"
                  type="text"
                  placeholder="STE Exemple"
                  className={inputClasses}
                />
              </div>
              <div className="space-y-1 md:col-span-2">
                <label className={labelClasses}>Téléphone</label>
                <input
                  name="soc_tel"
                  type="text"
                  placeholder="+216 00 000 000"
                  className={inputClasses}
                />
              </div>
              <div className="space-y-1 md:col-span-2">
                <label className={labelClasses}>Adresse</label>
                <input
                  name="soc_adr"
                  type="text"
                  placeholder="123 Rue de la Paix"
                  className={inputClasses}
                />
              </div>
              <div className="space-y-1">
                <label className={labelClasses}>Ville</label>
                <input
                  name="soc_ville"
                  type="text"
                  placeholder="Tunis"
                  className={inputClasses}
                />
              </div>
              <div className="space-y-1">
                <label className={labelClasses}>Code postal</label>
                <input
                  name="soc_cp"
                  type="text"
                  placeholder="1001"
                  className={inputClasses}
                />
              </div>
              <div className="space-y-1 md:col-span-2">
                <label className={labelClasses}>Matricule fiscale</label>
                <input
                  name="soc_mf"
                  type="text"
                  placeholder="1234567/A/P/M/000"
                  className={inputClasses}
                />
              </div>
            </div>
          </section>
          <section>
            <h3 className="text-[25px] font-bold text-black mb-6">Client</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className={labelClasses}>Nom du client</label>
                <input
                  name="cli_nom"
                  type="text"
                  placeholder="Client S.A."
                  className={inputClasses}
                />
              </div>
              <div className="space-y-1">
                <label className={labelClasses}>Prénom du client</label>
                <input
                  name="cli_prenom"
                  type="text"
                  placeholder="Client S.A."
                  className={inputClasses}
                />
              </div>
              <div className="space-y-1 md:col-span-2">
                <label className={labelClasses}>Téléphone</label>
                <input
                  name="cli_tel"
                  type="text"
                  placeholder="+216 00 000 000"
                  className={inputClasses}
                />
              </div>
              <div className="space-y-1 md:col-span-2">
                <label className={labelClasses}>Adresse</label>
                <input
                  name="cli_adr"
                  type="text"
                  placeholder="456 Avenue Habib Bourguiba"
                  className={inputClasses}
                />
              </div>
              <div className="space-y-1">
                <label className={labelClasses}>Ville</label>
                <input
                  name="cli_ville"
                  type="text"
                  placeholder="Sousse"
                  className={inputClasses}
                />
              </div>
              <div className="space-y-1">
                <label className={labelClasses}>Code postal</label>
                <input
                  name="cli_cp"
                  type="text"
                  placeholder="4000"
                  className={inputClasses}
                />
              </div>
              <div className="space-y-1 md:col-span-2">
                <label className={labelClasses}>
                  Matricule fiscale 
                </label>
                <input
                  name="cli_mf"
                  type="text"
                  placeholder="Matricule Client"
                  className={inputClasses}
                />
              </div>
            </div>
          </section>
          <section>
            <h3 className="text-[25px] font-bold text-black mb-6">
              {activeTab}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className={labelClasses}>Numéro</label>
                <input
                  name="doc_num"
                  type="text"
                  placeholder={
                    activeTab === "Facture" ? "FA-2024-001" : "DE-2024-001"
                  }
                  className={inputClasses}
                />
              </div>
              <div className="space-y-1">
                <label className={labelClasses}>Date</label>
                <input name="doc_date" type="date" className={inputClasses} />
              </div>
              {activeTab === "Facture" && (
                <>
                  <div className="space-y-1">
                    <label className={labelClasses}>Date d'échéance</label>
                    <input
                      name="doc_ech"
                      type="date"
                      className={inputClasses}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className={labelClasses}>Date de livraison</label>
                    <input
                      name="doc_liv"
                      type="date"
                      className={inputClasses}
                    />
                  </div>
                </>
              )}
            </div>
          </section>

          <div className="flex justify-end gap-4 mt-12 pt-8 border-t border-gray-100">
            <button
              type="submit"
              className="bg-[#2C3E50] text-white font-bold px-12 py-4 rounded-xl hover:bg-black transition-all"
            >
              Continuer vers les produits
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
