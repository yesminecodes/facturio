import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Form() {
  const [activeTab, setActiveTab] = useState("Facture");
  const navigate = useNavigate();
<<<<<<< HEAD
  const [errors, setErrors] = useState({}); /* un objet vide */
  const [logoError, setLogoError] = useState(false); /* état pour erreur de logo */

  /* Grâce au Base64 on peut envoyer une image comme une simple string */
  const fileToBase64 = (file) =>
    new Promise((resolve, reject) => { 
      /* Cette fonction prend un fichier en entrée et retourne une promesse 
         qui se résout avec la représentation Base64 du fichier ou se rejette en cas d'erreur */
      const reader = new FileReader(); /* Objet JavaScript qui permet de lire un fichier */
      reader.readAsDataURL(file); /* Lit le fichier et le convertit en Base64 */
      reader.onload = () => resolve(reader.result); /* Lorsque la lecture est terminée avec succès, la promesse est résolue avec le résultat de la lecture */
      reader.onerror = reject; /* Si une erreur se produit lors de la lecture du fichier, la promesse est rejetée */
    });

  const validate = (formData) => {
    const newErrors = {};
    if (!formData.get("soc_nom")) newErrors.soc_nom = true;
    if (!formData.get("soc_tel")) newErrors.soc_tel = true;
    if (!formData.get("soc_adr")) newErrors.soc_adr = true;
    if (!formData.get("soc_mf")) newErrors.soc_mf = true;
    if (!formData.get("cli_nom")) newErrors.cli_nom = true;
    if (!formData.get("cli_tel")) newErrors.cli_tel = true;
    if (!formData.get("doc_num")) newErrors.doc_num = true;
    if (!formData.get("doc_date")) newErrors.doc_date = true;
    return newErrors; /* retourne l'objet contenant toutes les erreurs détectées */
  };

  /* async permet d'utiliser await à l'intérieur de la fonction */
  async function submitbutton(e) {
    e.preventDefault(); /* empêche le rechargement de la page lors de la soumission du formulaire */
    const formData = new FormData(e.target); /* FormData récupère tous les champs du formulaire */

    const newErrors = validate(formData);
    if (Object.keys(newErrors).length > 0) { 
      /* Si l'objet newErrors contient au moins une clé, cela signifie qu'il y a des erreurs de validation */
      setErrors(newErrors); /* Met à jour l'état des erreurs avec les nouvelles erreurs détectées */
      return;
    }

    const logoFile = formData.get("logo"); /* récupère le fichier uploadé */

    if (logoFile && logoFile.size > 2 * 1024 * 1024) {
      setLogoError(true); /* on définit l'erreur pour le logo */
      return;
    } else {
      setLogoError(false); /* sinon pas d'erreur */
    }

    const logoBase64 = logoFile ? await fileToBase64(logoFile) : null;
    /* await “waits” for the Base64 string to be ready before proceeding to the next line */
    /*Without it, the code would continue before the result is ready*/

=======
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
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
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

<<<<<<< HEAD
    navigate("/ajout", { state: data }); /* on passe les données à la page suivante */
  }

  const inputClasses = (field) =>
    `text-black w-full px-4 py-2.5 bg-gray-50/50 border rounded-xl text-sm focus:bg-white focus:ring-2 outline-none transition-all placeholder:text-gray-400 ${
      errors[field]
        ? "border-red-500 focus:ring-red-200"
        : "border-gray-200 focus:ring-[#2C3E50]/10 focus:border-[#2C3E50]"
    }`;

=======
    navigate("/ajout", { state: data });
  }

  const inputClasses =
    "text-black w-full px-4 py-2.5 bg-gray-50/50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-[#2C3E50]/10 focus:border-[#2C3E50] outline-none transition-all placeholder:text-gray-400";
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
  const labelClasses =
    "block text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-1 ml-1";

  return (
    <div className="py-[100px] px-4 md:px-[10%] lg:px-[20%]">
      <div
        className="flex mb-5 max-w-4xl mx-auto overflow-hidden rounded-t-xl"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        {["Facture", "Devis"].map((tab) => (
<<<<<<< HEAD
          /* Itère sur un tableau contenant les deux types de documents et génère un bouton pour chaque type */
=======
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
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
<<<<<<< HEAD
                  name="logo"
                  type="file"
                  accept="image/*"
                  className={inputClasses(null)}
                />
                {logoError && (
                  <p className="text-red-500 text-sm">Image trop grande (max 2Mo)</p>
                )}
              </div>
              <div className="space-y-1">
                <label className={labelClasses}>Nom de l'entreprise *</label>
                <input
                  name="soc_nom"
                  type="text"
                  placeholder="Entreprise"
                  className={inputClasses("soc_nom")}
                  onChange={() => setErrors((p) => ({ ...p, soc_nom: false }))} /*Lorsque l'utilisateur modifie le champ du nom de l'entreprise, cette fonction est appelée pour mettre à jour l'état des erreurs. Elle utilise la syntaxe de mise à jour d'état basée sur la valeur précédente (p) pour conserver les autres erreurs inchangées tout en définissant l'erreur spécifique du nom de l'entreprise (soc_nom) sur false, indiquant que ce champ est maintenant considéré comme valide.*/
                />
              </div>
              <div className="space-y-1 md:col-span-2">
                <label className={labelClasses}>Téléphone *</label>
=======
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
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
                <input
                  name="soc_tel"
                  type="text"
                  placeholder="+216 00 000 000"
<<<<<<< HEAD
                  className={inputClasses("soc_tel")}
                  onChange={() => setErrors((p) => ({ ...p, soc_tel: false }))}
                />
              </div>
              <div className="space-y-1 md:col-span-2">
                <label className={labelClasses}>Adresse *</label>
=======
                  className={inputClasses}
                />
              </div>
              <div className="space-y-1 md:col-span-2">
                <label className={labelClasses}>Adresse</label>
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
                <input
                  name="soc_adr"
                  type="text"
                  placeholder="123 Rue de la Paix"
<<<<<<< HEAD
                  className={inputClasses("soc_adr")}
                  onChange={() => setErrors((p) => ({ ...p, soc_adr: false }))}
=======
                  className={inputClasses}
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
                />
              </div>
              <div className="space-y-1">
                <label className={labelClasses}>Ville</label>
                <input
                  name="soc_ville"
                  type="text"
                  placeholder="Tunis"
<<<<<<< HEAD
                  className={inputClasses(null)}
=======
                  className={inputClasses}
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
                />
              </div>
              <div className="space-y-1">
                <label className={labelClasses}>Code postal</label>
                <input
                  name="soc_cp"
                  type="text"
                  placeholder="1001"
<<<<<<< HEAD
                  className={inputClasses(null)}
                />
              </div>
              <div className="space-y-1 md:col-span-2">
                <label className={labelClasses}>Matricule fiscale *</label>
=======
                  className={inputClasses}
                />
              </div>
              <div className="space-y-1 md:col-span-2">
                <label className={labelClasses}>Matricule fiscale</label>
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
                <input
                  name="soc_mf"
                  type="text"
                  placeholder="1234567/A/P/M/000"
<<<<<<< HEAD
                  className={inputClasses("soc_mf")}
                  onChange={() => setErrors((p) => ({ ...p, soc_mf: false }))}
=======
                  className={inputClasses}
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
                />
              </div>
            </div>
          </section>
<<<<<<< HEAD

=======
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
          <section>
            <h3 className="text-[25px] font-bold text-black mb-6">Client</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
<<<<<<< HEAD
                <label className={labelClasses}>Nom du client *</label>
                <input
                  name="cli_nom"
                  type="text"
                  placeholder="Client"
                  className={inputClasses("cli_nom")}
                  onChange={() => setErrors((p) => ({ ...p, cli_nom: false }))}
=======
                <label className={labelClasses}>Nom du client</label>
                <input
                  name="cli_nom"
                  type="text"
                  placeholder="Client S.A."
                  className={inputClasses}
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
                />
              </div>
              <div className="space-y-1">
                <label className={labelClasses}>Prénom du client</label>
                <input
                  name="cli_prenom"
                  type="text"
<<<<<<< HEAD
                  placeholder="Client"
                  className={inputClasses(null)}
                />
              </div>
              <div className="space-y-1 md:col-span-2">
                <label className={labelClasses}>Téléphone *</label>
=======
                  placeholder="Client S.A."
                  className={inputClasses}
                />
              </div>
              <div className="space-y-1 md:col-span-2">
                <label className={labelClasses}>Téléphone</label>
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
                <input
                  name="cli_tel"
                  type="text"
                  placeholder="+216 00 000 000"
<<<<<<< HEAD
                  className={inputClasses("cli_tel")}
                  onChange={() => setErrors((p) => ({ ...p, cli_tel: false }))}
=======
                  className={inputClasses}
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
                />
              </div>
              <div className="space-y-1 md:col-span-2">
                <label className={labelClasses}>Adresse</label>
                <input
                  name="cli_adr"
                  type="text"
                  placeholder="456 Avenue Habib Bourguiba"
<<<<<<< HEAD
                  className={inputClasses(null)}
=======
                  className={inputClasses}
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
                />
              </div>
              <div className="space-y-1">
                <label className={labelClasses}>Ville</label>
                <input
                  name="cli_ville"
                  type="text"
                  placeholder="Sousse"
<<<<<<< HEAD
                  className={inputClasses(null)}
=======
                  className={inputClasses}
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
                />
              </div>
              <div className="space-y-1">
                <label className={labelClasses}>Code postal</label>
                <input
                  name="cli_cp"
                  type="text"
                  placeholder="4000"
<<<<<<< HEAD
                  className={inputClasses(null)}
                />
              </div>
              <div className="space-y-1 md:col-span-2">
                <label className={labelClasses}>Matricule fiscale</label>
=======
                  className={inputClasses}
                />
              </div>
              <div className="space-y-1 md:col-span-2">
                <label className={labelClasses}>
                  Matricule fiscale 
                </label>
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
                <input
                  name="cli_mf"
                  type="text"
                  placeholder="Matricule Client"
<<<<<<< HEAD
                  className={inputClasses(null)}
=======
                  className={inputClasses}
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
                />
              </div>
            </div>
          </section>
<<<<<<< HEAD

=======
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
          <section>
            <h3 className="text-[25px] font-bold text-black mb-6">
              {activeTab}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
<<<<<<< HEAD
                <label className={labelClasses}>Numéro *</label>
=======
                <label className={labelClasses}>Numéro</label>
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
                <input
                  name="doc_num"
                  type="text"
                  placeholder={
                    activeTab === "Facture" ? "FA-2024-001" : "DE-2024-001"
                  }
<<<<<<< HEAD
                  className={inputClasses("doc_num")}
                  onChange={() => setErrors((p) => ({ ...p, doc_num: false }))}
                />
              </div>
              <div className="space-y-1">
                <label className={labelClasses}>Date *</label>
                <input
                  name="doc_date"
                  type="date"
                  className={inputClasses("doc_date")}
                  onChange={() => setErrors((p) => ({ ...p, doc_date: false }))}
                />
=======
                  className={inputClasses}
                />
              </div>
              <div className="space-y-1">
                <label className={labelClasses}>Date</label>
                <input name="doc_date" type="date" className={inputClasses} />
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
              </div>
              {activeTab === "Facture" && (
                <>
                  <div className="space-y-1">
                    <label className={labelClasses}>Date d'échéance</label>
                    <input
                      name="doc_ech"
                      type="date"
<<<<<<< HEAD
                      className={inputClasses(null)}
=======
                      className={inputClasses}
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
                    />
                  </div>
                  <div className="space-y-1">
                    <label className={labelClasses}>Date de livraison</label>
                    <input
                      name="doc_liv"
                      type="date"
<<<<<<< HEAD
                      className={inputClasses(null)}
=======
                      className={inputClasses}
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
                    />
                  </div>
                </>
              )}
            </div>
          </section>

          <div className="flex justify-end gap-4 mt-12 pt-8 border-t border-gray-100">
<<<<<<< HEAD
            {Object.values(errors).some(Boolean) && ( /* Transforme l'objet errors en tableau et vérifie s’il y a au moins une valeur true*/
              <p className="text-red-500 text-sm font-medium self-center">
                Veuillez remplir tous les champs obligatoires.
              </p>
            )}
=======
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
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
