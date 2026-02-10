import { useLocation, useNavigate } from "react-router-dom"; /*permet de récupérer les données envoyées depuis la page précédente*/
import { useState, useEffect } from "react"; /*stocker des valeurs*/
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function Ajout() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const type = state?.type || "Document";
  const societe = state?.societe || {};
  const client = state?.client || {};
  const docMeta = state?.facture || {};

  const [designation, setDesignation] = useState("");
  const [quantite, setQuantite] = useState("");
  const [prix, setPrix] = useState("");
  const [produits, setProduits] = useState([]);
  const [editId, setEditId] = useState(null);
  const [showTVA, setShowTVA] = useState(true);
  const [applyRemise, setApplyRemise] = useState(false);
  const [remiseValue, setRemiseValue] = useState(0);
  const [remiseType, setRemiseType] = useState("pourcentage");

  const TVA_RATE = 19;

  const inputClasses =
    "text-black w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:border-black transition-all";
  const labelClasses =
    "block text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-1 ml-1";

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("produits")) || [];
    setProduits(saved);
  }, []); /*S’exécute une seule fois (au chargement)*/

  useEffect(() => {
    localStorage.setItem("produits", JSON.stringify(produits)); /*transformer une donnée JavaScript en texte JSON*/
  }, [produits]); /*S’exécute seulement quand produits change*/

  function ajouterOuModifierProduit() {
    if (!designation || !quantite || !prix) return;

    const q = Number(quantite);
    const p = Number(prix);
    const newProduct = {
      id: Date.now(),
      designation,
      quantite: q,
      prix: p,
      total: q * p,
    };

    const updatedProduits = editId
      ? produits.map((prod) => (prod.id === editId ? newProduct : prod))
      : [...produits, newProduct]; /*copie tous les produits existants et ajoute le nouveau produit à la fin*/

    setProduits(updatedProduits);
    setDesignation("");
    setQuantite("");
    setPrix("");
    setEditId(null);
  }

  const sousTotal = () => produits.reduce((total, p) => total + p.total, 0); /*transformer un tab en une seule valeur*/
  const tva = () => (showTVA ? (sousTotal() * TVA_RATE) / 100 : 0);
  const remise = () => {
    if (!applyRemise) return 0;
    return remiseType === "pourcentage"
      ? sousTotal() * (Number(remiseValue) / 100)
      : Number(remiseValue);
  };
  const totalTTC = () => sousTotal() + tva() - remise();

  const generatePDF = () => {
    const element = document.getElementById("facture-container");
    if (!element) return;

    html2canvas(element, {
      scale: 2,
      useCORS: true, /*autorise images externes*/
      backgroundColor: "#fff",
      onclone: (doc) => { /*Cache tous les éléments avec la classe .no-pdf*/ /*créer une copie du DOM en mémoire*/
        doc
          .querySelectorAll(".no-pdf")
          .forEach((el) => (el.style.display = "none"));
      },
    }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${type}_${docMeta.numero || "export"}.pdf`);
    });
  };

  const downloadJSON = () => {
    const data = {
      type,
      societe,
      client,
      facture: docMeta,
      produits,
      totals: {
        sousTotal: sousTotal(),
        tva: tva(),
        remise: remise(),
        totalTTC: totalTTC(),
      },
    };

    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: "application/json" }); /*Créer un fichier virtuel (Blob)*/
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `${type}_${docMeta.numero || "facture"}.json`;
    a.click();

    URL.revokeObjectURL(url);
  };

  const saveToProfile = () => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user || !user.id) {
      alert("Erreur: Vous devez être connecté pour enregistrer cette facture.");
      return;
    }

    if (produits.length === 0) {
      alert("Veuillez ajouter au moins un article.");
      return;
    }

    fetch("http://localhost/backend/document.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" }, /*indique qu’on envoie du JSON*/
      body: JSON.stringify({
        user_id: user.id,
        type,
        societe,
        client,
        docMeta,
        produits,
        totals: {
          sousTotal: sousTotal(),
          tva: tva(),
          remise: remise(),
          totalTTC: totalTTC(),
        },
      }),  /*on envoie toutes les données de la facture sous forme de JSON*/
    })
      .then((res) => res.json()) /*convertit la réponse JSON en objet JavaScript*/
      .then((data) => {
        if (data.status === "success") {
          alert("Facture enregistrée avec succès dans votre profil !");
        } else {
          alert("Erreur lors de la sauvegarde: " + data.message);
        }
      })
      .catch((err) => {
        console.error("Erreur fetch:", err);
        alert("Impossible de contacter le serveur.");
      });
  };

  return (
    <div
      className="min-h-screen py-[100px] px-4"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="bg-white shadow-xl rounded-2xl p-8 border border-gray-100">
          <button
            onClick={() => navigate(-1)}
            className="mb-6 text-sm text-white font-bold flex items-center gap-2 text-gray-400 hover:text-black hover:bg-white hover:border-black transition-all"
          >
            ← Retour
          </button>
          <h3 className="text-2xl font-bold text-black mb-6">
            Ajouter un article
          </h3>
          <div className="gap-4">
            <div>
              <label className={labelClasses}>Désignation</label>
              <input
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
                type="text"
                placeholder="Service ou Produit"
                className={inputClasses}
              />
            </div>
            <br />
            <div>
              <label className={labelClasses}>Quantité</label>
              <input
                value={quantite}
                onChange={(e) => setQuantite(e.target.value)}
                type="number"
                className={inputClasses}
              />
            </div>
            <br />
            <div>
              <label className={labelClasses}>Prix Unitaire (HT)</label>
              <input
                value={prix}
                onChange={(e) => setPrix(e.target.value)} /*e=event*/
                type="text"
                placeholder="0.000"
                className={inputClasses}
              />
            </div>
            <br />
            <div className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <label className={labelClasses}>TVA (19%)</label>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showTVA}
                    onChange={() => setShowTVA(!showTVA)}
                    className="sr-only peer"
                    defaultChecked
                  />
                  <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600" />
                </label>
              </div>
            </div>
            <br />
            <div className="space-y-1">
              <div className="flex items-center justify-between px-1">
                <label className={labelClasses}>Remise</label>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={applyRemise}
                    onChange={() => setApplyRemise(!applyRemise)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600" />
                </label>
              </div>
              {applyRemise && (
                <>
                  <input
                    type="text"
                    value={remiseValue}
                    onChange={(e) => setRemiseValue(e.target.value)}
                    className={inputClasses}
                    placeholder="Valeur"
                  />
                  <div className="flex items-center gap-6 mt-2">
                    <div className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="remise"
                        value="pourcentage"
                        checked={remiseType === "pourcentage"}
                        onChange={(e) => setRemiseType(e.target.value)}
                      />
                      <label className={labelClasses}>Pourcentage</label>
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="remise"
                        value="montant"
                        checked={remiseType === "montant"}
                        onChange={(e) => setRemiseType(e.target.value)}
                      />
                      <label className={labelClasses}>Montant</label>
                    </div>
                  </div>
                </>
              )}
            </div>
            <br />
            <div className="flex items-end">
              <button
                onClick={ajouterOuModifierProduit}
                className="w-full bg-[#2C3E50] text-white font-bold py-2.5 rounded-xl hover:bg-white hover:text-[#2C3E50] hover:border-[#2C3E50] focus:outline-none"
              >
                {editId ? "Modifier" : "Ajouter"}
              </button>
            </div>
          </div>
        </div>
        <div
          id="facture-container"
          className="bg-white p-12 shadow-2xl rounded-sm border border-gray-100 text-black min-h-[1000px] font-Inter"
        >
          <div className="grid grid-cols-2 gap-12 border-b-2 border-gray-100 pb-10 mb-10">
            <div>
              <img src={societe.logo} className="h-20 w-30 pb-2" alt="Logo société" />
              <h2 className="text-2xl font-black text-[#2C3E50] mb-3 uppercase tracking-tight">
                {societe.nom || "SOCIÉTÉ"}
              </h2>
              <div className="text-sm text-gray-600 space-y-1">
                <p>{societe.adresse}</p>
                <p>
                  {societe.codePostal} {societe.ville}
                </p>
                <p className="pt-2">Tél: {societe.tel}</p>
                <p>MF: {societe.matricule}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3">
                Facturé à
              </p>
              <h2 className="text-xl font-bold mb-2">
                {client.nom || "CLIENT"}
              </h2>
              <div className="text-sm text-gray-600 space-y-1">
                <p>{client.adresse}</p>
                <p>
                  {client.codePostal} {client.ville}
                </p>
                <p className="font-semibold text-black">{client.tel}</p>
                {client.matricule && (
                  <p className="text-xs">MF: {client.matricule}</p>
                )}
              </div>
            </div>
          </div>

          <div className="flex justify-between items-end mb-10">
            <div>
              <h1 className="text-4xl font-black uppercase text-[#2C3E50]">
                {type}
              </h1>
              <p className="text-lg font-medium text-gray-500">
                N° {docMeta.numero || "---"}
              </p>
            </div>
            <div className="text-right text-sm border-l-4 border-[#2C3E50] pl-6">
              <p className="text-gray-400 font-bold uppercase text-[10px]">
                Date d'émission
              </p>
              <p className="font-bold text-lg">{docMeta.date || "---"}</p>
              {docMeta.echeance && (
                <div className="mt-2">
                  <p className="text-gray-400 font-bold uppercase text-[10px]">
                    Échéance
                  </p>
                  <p className="font-semibold">{docMeta.echeance}</p>
                </div>
              )}
            </div>
          </div>
          <table className="w-full mb-12">
            <thead>
              <tr className="bg-[#2C3E50] text-white text-[11px] uppercase tracking-widest">
                <th className="text-left p-4 rounded-tl-lg">Désignation</th>
                <th className="p-4">Quantité</th>
                <th className="p-4">Prix Unitaire (HT)</th>
                <th className="text-right p-4 rounded-tr-lg">Total HT</th>
                <th className="p-4 w-[250px] print:hidden no-pdf" />
              </tr>
            </thead>
            <tbody className="text-sm">
              {produits.map((p) => (
                <tr
                  key={p.id}
                  className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                >
                  <td className="p-4 font-medium">{p.designation}</td>
                  <td className="p-4 text-center">{p.quantite}</td>
                  <td className="p-4 text-center">{p.prix.toFixed(3)} DT</td>
                  <td className="p-4 text-right font-bold">
                    {p.total.toFixed(3)} DT
                  </td>
                  <td className="pl-5 print:hidden no-pdf">
                    <button
                      onClick={() => {
                        setEditId(p.id);
                        setDesignation(p.designation);
                        setQuantite(p.quantite);
                        setPrix(p.prix);
                      }}
                      className="bg-green-300 border-green-700 text-green-700 font-bold hover:text-white hover:bg-green-700 hover:border-green-700"
                    >
                      Modifier
                    </button>
                    <button
                      onClick={() =>
                        setProduits(produits.filter((x) => x.id !== p.id))
                      }
                      className="bg-red-300 border-red-700 text-red-700 font-bold hover:text-white hover:bg-red-700 hover:border-red-700"
                    >
                      Supprimer
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="flex justify-end">
            <div className="w-72 space-y-3 bg-gray-50 p-6 rounded-2xl border border-gray-200">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500 font-medium">
                  Total Hors Taxe
                </span>
                <span className="font-bold">{sousTotal().toFixed(3)} DT</span>
              </div>
              {showTVA && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 font-medium">
                    TVA ({TVA_RATE}%)
                  </span>
                  <span className="font-bold">{tva().toFixed(3)} DT</span>
                </div>
              )}
              {applyRemise && (
                <div className="flex justify-between text-sm text-red-600">
                  <span className="font-medium">Remise</span>
                  <span className="font-bold">-{remise().toFixed(3)} DT</span>
                </div>
              )}
              <div className="pt-3 border-t border-gray-200">
                <div className="flex justify-between items-center text-[#2C3E50]">
                  <span className="text-xs font-black uppercase tracking-widest">
                    Total {showTVA ? "TTC" : "HT"}
                  </span>
                  <span className="text-xl font-black">
                    {totalTTC().toFixed(3)} DT
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-20">
          <button
            onClick={saveToProfile}
            className="flex-1 bg-blue-600 text-white font-black py-5 rounded-2xl shadow-xl hover:bg-blue-700 transition-all uppercase tracking-widest"
          >
            Enregistrer Profil
          </button>
          <button
            onClick={generatePDF}
            className="flex-1 bg-green-600 text-white font-black py-5 rounded-2xl shadow-xl hover:bg-green-700 hover:border-none transition-all uppercase tracking-widest"
          >
            Télécharger PDF
          </button>
          <button
            onClick={() => window.print()}
            className="bg-gray-200 text-gray-700 font-black px-10 py-5 rounded-2xl hover:bg-gray-300 hover:border-none transition-all uppercase tracking-widest"
          >
            Imprimer
          </button>
          <button
            onClick={downloadJSON}
            className="bg-gray-200 text-gray-700 font-black px-10 py-5 rounded-2xl hover:bg-gray-300 hover:border-none transition-all uppercase tracking-widest"
          >
            JSON
          </button>
        </div>
      </div>
    </div>
  );
}