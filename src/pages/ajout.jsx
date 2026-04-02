<<<<<<< HEAD
import { useLocation, useNavigate } from "react-router-dom"; /*uselocation pour accéder aux données passées d’une page à l’autre via navigate*/
import { useState, useMemo, useEffect } from "react"; /*usememo pour mémoriser un calcul et ne le recalculer que si certaines dépendances changent*/
import jsPDF from "jspdf"; /*une bibliothèque JavaScript qui permet de générer des fichiers PDF depuis le code*/
import html2canvas from "html2canvas"; /*une bibliothèque JavaScript qui transforme un élément HTML en image*/

  const TVA_RATE = 19;

  const inputClasses ="text-black w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:border-black transition-all";
  const labelClasses = "block text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-1 ml-1";

export default function Ajout() {
  const { state } = useLocation(); /*récupère les données passées via la navigation depuis la page précédente*/
=======
import { useLocation, useNavigate } from "react-router-dom"; /*permet de récupérer les données envoyées depuis la page précédente*/
import { useState, useEffect } from "react"; /*stocker des valeurs*/
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function Ajout() {
  const { state } = useLocation();
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
  const navigate = useNavigate();

  const type = state?.type || "Document";
  const societe = state?.societe || {};
  const client = state?.client || {};
  const docMeta = state?.facture || {};

  const [designation, setDesignation] = useState("");
  const [quantite, setQuantite] = useState("");
  const [prix, setPrix] = useState("");
<<<<<<< HEAD
  const [produits, setProduits] = useState(() => { /*lazy initializer: runs once on mount to load saved produits from localStorage*/
    const saved = localStorage.getItem("produits");
    return saved ? JSON.parse(saved) : []; /*if data exists parse it, otherwise start with an empty array*/
  });

  useEffect(() => { /*runs every time produits changes to keep localStorage in sync*/
    localStorage.setItem("produits", JSON.stringify(produits));
  }, [produits]);
=======
  const [produits, setProduits] = useState([]);
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
  const [editId, setEditId] = useState(null);
  const [showTVA, setShowTVA] = useState(true);
  const [applyRemise, setApplyRemise] = useState(false);
  const [remiseValue, setRemiseValue] = useState(0);
  const [remiseType, setRemiseType] = useState("pourcentage");
<<<<<<< HEAD
  const [inputError, setInputError] = useState(false);

  const ajouterOuModifierProduit = () => {
    if (!designation || !quantite || !prix) {
      setInputError(true);
      return;
    }
    setInputError(false); /*cela permet de masquer le message d’erreur si l’utilisateur a corrigé les champs*/

    const q = Number(quantite); /*convertit la chaîne de caractères en nombre*/
    const p = Number(prix);
    const newProduct = { /*création d'un nouvel objet produit*/
      id: editId ?? Date.now(), /*si editId est null ou undefined, on utilise Date.now() pour générer un ID unique basé sur le timestamp actuel.*/
=======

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
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
      designation,
      quantite: q,
      prix: p,
      total: q * p,
    };

    const updatedProduits = editId
<<<<<<< HEAD
      ? produits.map((prod) => (prod.id === editId ? newProduct : prod)) /* Si le produit courant a le même ID que editId on le remplace par newProduct sinon on le garde tel quel*/
      : [...produits, newProduct]; /* on copie tous les produits existants dans un nouveau tableau et on ajoute le nouveau produit à la fin du tableau*/
=======
      ? produits.map((prod) => (prod.id === editId ? newProduct : prod))
      : [...produits, newProduct]; /*copie tous les produits existants et ajoute le nouveau produit à la fin*/
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8

    setProduits(updatedProduits);
    setDesignation("");
    setQuantite("");
    setPrix("");
<<<<<<< HEAD
    setEditId(null); /*on réinitialise editId à null pour indiquer qu'on n'est plus en mode édition, mais prêt à ajouter un nouveau produit si l'utilisateur le souhaite.*/
  }

  const sousTotal = useMemo(/*.reduce() est une méthode JavaScript des tableaux qui transforme un tableau en une seule valeur*/
    () => produits.reduce((total, p) => total + p.total, 0),/* total est ce qui est “accumulé” au fil des itérations, p est le produit courant, 0 est la valeur initiale de total avant la première itération*/
    [produits],/*recalcule le sous-total uniquement lorsque la liste des produits change*/
  );

  const tva = useMemo(
    () => (showTVA ? (sousTotal * TVA_RATE) / 100 : 0), /*si showTva est true on calcule sinon 0*/
    [showTVA, sousTotal], /*recalcule la TVA uniquement lorsque showTVA ou sousTotal change*/
  );

  const remise = useMemo(() => {
    if (!applyRemise) return 0; /*si !applyRemise est true, on ne calcule pas de remise et on retourne 0*/
    return remiseType === "pourcentage" /*si le type de remise est pourcentage, on calcule la remise en pourcentage du sous-total, sinon on considère que c'est un montant fixe à soustraire du total*/
      ? sousTotal * (Number(remiseValue) / 100)
      : Number(remiseValue);
  }, [applyRemise, remiseType, remiseValue, sousTotal]); 

  const total = useMemo(
    () => sousTotal + tva - remise,
    [sousTotal, tva, remise],
  );

  const generatePDF = () => {
    const element = document.getElementById("facture-container");
    if (!element) return; /*if the element doesn’t exist stop the function*/

    html2canvas(element, {
      scale: 2, /*increases resolution for better quality PDF*/
      useCORS: true, /*allows cross-origin images to be included*/
      backgroundColor: "#fff",
      onclone: (doc) => { /*lets you modify the cloned version without changing the actual page in the browser*/
        doc /*the cloned DOM*/
          .querySelectorAll(".no-pdf") /*selects all elements with class no-pdf*/
          .forEach((el) => (el.style.display = "none")); /*loops through those elements and sets their display to none to hide them in the PDF*/
      },
    }).then((canvas) => { /*executes when html2canvas finishes rendering*/
      const imgData = canvas.toDataURL("image/png"); /*converts the canvas into a base64 PNG image*/
      const pdf = new jsPDF("p", "mm", "a4"); /*creates a PDF object with portrait orientation, millimeters as units, and A4 page size*/
      const pdfWidth = pdf.internal.pageSize.getWidth();/*width of the PDF page*/
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;/*scales the canvas proportionally to fit the PDF width*/
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight); /*adds the image to the PDF at position (0,0) with the calculated width and height*/
      pdf.save(`${type}_${docMeta.numero || "export"}.pdf`); /*saves the generated PDF with a filename based on the document type and number*/
=======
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
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
    });
  };

  const downloadJSON = () => {
    const data = {
      type,
      societe,
      client,
      facture: docMeta,
      produits,
<<<<<<< HEAD
      totals: { sousTotal, tva, remise, total },
    };

    const json = JSON.stringify(data, null, 2); /*converts a JS object into a JSON string*/
    const blob = new Blob([json], { type: "application/json" }); /*creates a new Blob object containing the JSON string, with the MIME type set to application/json*/
    const url = URL.createObjectURL(blob);/*generates a temporary URL pointing to the blob so the browser allows it to download it as a file*/
    const a = document.createElement("a");
    a.href = url;
    a.download = `${type}_${docMeta.numero || "facture"}.json`; /*sets the default download filename*/
    a.click(); /*programmatically clicks the element to trigger the download*/
    URL.revokeObjectURL(url); /*releases the memory associated with the temporary URL since it’s no longer needed after the download is triggered*/
  };

  const saveToProfile = () => {
=======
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

>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
    if (produits.length === 0) {
      alert("Veuillez ajouter au moins un article.");
      return;
    }

    fetch("http://localhost/backend/document.php", {
<<<<<<< HEAD
      method: "POST", /*sends data to the server sécurisement en utilisant la méthode POST*/
      headers: { "Content-Type": "application/json" }, /*indique que le corps de la requête est au format JSON, ce qui permet au serveur de le parser correctement*/
      credentials: "include", /*permet d’envoyer les cookies avec la requête pour maintenir la session de l'utilisateur, nécessaire pour que le serveur puisse associer le document à l'utilisateur connecté*/
      body: JSON.stringify({
=======
      method: "POST",
      headers: { "Content-Type": "application/json" }, /*indique qu’on envoie du JSON*/
      body: JSON.stringify({
        user_id: user.id,
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
        type,
        societe,
        client,
        docMeta,
<<<<<<< HEAD
        totals: { sousTotal, tva, remise, total },
      }), /*convertit les données du document en une chaîne JSON pour les envoyer au serveur dans le corps de la requête*/
    })
      .then((res) => res.json())
=======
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
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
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
<<<<<<< HEAD
            Retour
=======
            ← Retour
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
          </button>
          <h3 className="text-2xl font-bold text-black mb-6">
            Ajouter un article
          </h3>
          <div className="gap-4">
            <div>
              <label className={labelClasses}>Désignation</label>
              <input
                value={designation}
<<<<<<< HEAD
                onChange={(e) => { setDesignation(e.target.value); setInputError(false); }} /*met à jour la valeur de designation et réinitialise l'état d'erreur d'entrée si l'utilisateur modifie le champ de désignation*/
=======
                onChange={(e) => setDesignation(e.target.value)}
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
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
<<<<<<< HEAD
                onChange={(e) => { setQuantite(e.target.value); setInputError(false); }}
=======
                onChange={(e) => setQuantite(e.target.value)}
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
                type="number"
                className={inputClasses}
              />
            </div>
            <br />
            <div>
              <label className={labelClasses}>Prix Unitaire (HT)</label>
              <input
                value={prix}
<<<<<<< HEAD
                onChange={(e) => { setPrix(e.target.value); setInputError(false); }}
=======
                onChange={(e) => setPrix(e.target.value)} /*e=event*/
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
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
<<<<<<< HEAD
                    checked={showTVA} /*L’état du checkbox dépend de la variable showTVA.*/
                    onChange={() => setShowTVA(!showTVA)} /*Lorsque l’utilisateur clique sur le checkbox, la fonction onChange est déclenchée, inversant la valeur de showTVA ce qui met à jour l’état du composant et entraîne un nouveau rendu avec la TVA affichée ou masquée en conséquence.*/
                    className="sr-only peer"
=======
                    checked={showTVA}
                    onChange={() => setShowTVA(!showTVA)}
                    className="sr-only peer"
                    defaultChecked
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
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
<<<<<<< HEAD
                    onChange={() => setApplyRemise(!applyRemise)} 
=======
                    onChange={() => setApplyRemise(!applyRemise)}
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600" />
                </label>
              </div>
<<<<<<< HEAD
              {applyRemise && ( /*si applyremise est true cette partie s'affiche*/
=======
              {applyRemise && (
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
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
<<<<<<< HEAD
=======

>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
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
<<<<<<< HEAD
            <div className="flex flex-col items-start">
              {inputError && (
                <p className="text-red-500 text-sm font-medium mb-2">
                  Veuillez remplir tous les champs de l'article.
                </p>
              )}
=======
            <div className="flex items-end">
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
              <button
                onClick={ajouterOuModifierProduit}
                className="w-full bg-[#2C3E50] text-white font-bold py-2.5 rounded-xl hover:bg-white hover:text-[#2C3E50] hover:border-[#2C3E50] focus:outline-none"
              >
                {editId ? "Modifier" : "Ajouter"}
              </button>
            </div>
          </div>
        </div>
<<<<<<< HEAD

=======
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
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
<<<<<<< HEAD
                <p>{societe.codePostal} {societe.ville}</p>
=======
                <p>
                  {societe.codePostal} {societe.ville}
                </p>
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
                <p className="pt-2">Tél: {societe.tel}</p>
                <p>MF: {societe.matricule}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3">
                Facturé à
              </p>
<<<<<<< HEAD
              <h2 className="text-xl font-bold mb-2">{client.nom || "CLIENT"}</h2>
              <div className="text-sm text-gray-600 space-y-1">
                <p>{client.adresse}</p>
                <p>{client.codePostal} {client.ville}</p>
                <p className="font-semibold text-black">{client.tel}</p>
                {client.matricule && <p className="text-xs">MF: {client.matricule}</p>}
=======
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
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
              </div>
            </div>
          </div>

          <div className="flex justify-between items-end mb-10">
            <div>
<<<<<<< HEAD
              <h1 className="text-4xl font-black uppercase text-[#2C3E50]">{type}</h1>
              <p className="text-lg font-medium text-gray-500">N° {docMeta.numero || "---"}</p>
            </div>
            <div className="text-right text-sm border-l-4 border-[#2C3E50] pl-6">
              <p className="text-gray-400 font-bold uppercase text-[10px]">Date d'émission</p>
              <p className="font-bold text-lg">{docMeta.date || "---"}</p>
              {docMeta.echeance && (
                <div className="mt-2">
                  <p className="text-gray-400 font-bold uppercase text-[10px]">Échéance</p>
=======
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
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
                  <p className="font-semibold">{docMeta.echeance}</p>
                </div>
              )}
            </div>
          </div>
<<<<<<< HEAD

=======
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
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
<<<<<<< HEAD
                <tr key={p.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="p-4 font-medium">{p.designation}</td>
                  <td className="p-4 text-center">{p.quantite}</td>
                  <td className="p-4 text-center">{p.prix.toFixed(3)} DT</td> {/*3 chiffres après la virgule pour les prix*/}
                  <td className="p-4 text-right font-bold">{p.total.toFixed(3)} DT</td>
=======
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
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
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
<<<<<<< HEAD
                      onClick={() => setProduits(produits.filter((x) => x.id !== p.id))} /*filter() garde tous les produits sauf celui cliqué*/
=======
                      onClick={() =>
                        setProduits(produits.filter((x) => x.id !== p.id))
                      }
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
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
<<<<<<< HEAD
                <span className="text-gray-500 font-medium">Total Hors Taxe</span>
                <span className="font-bold">{sousTotal.toFixed(3)} DT</span>
              </div>
              {showTVA && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 font-medium">TVA ({TVA_RATE}%)</span>
                  <span className="font-bold">{tva.toFixed(3)} DT</span>
=======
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
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
                </div>
              )}
              {applyRemise && (
                <div className="flex justify-between text-sm text-red-600">
                  <span className="font-medium">Remise</span>
<<<<<<< HEAD
                  <span className="font-bold">-{remise.toFixed(3)} DT</span>
=======
                  <span className="font-bold">-{remise().toFixed(3)} DT</span>
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
                </div>
              )}
              <div className="pt-3 border-t border-gray-200">
                <div className="flex justify-between items-center text-[#2C3E50]">
                  <span className="text-xs font-black uppercase tracking-widest">
                    Total {showTVA ? "TTC" : "HT"}
                  </span>
<<<<<<< HEAD
                  <span className="text-xl font-black">{total.toFixed(3)} DT</span>
=======
                  <span className="text-xl font-black">
                    {totalTTC().toFixed(3)} DT
                  </span>
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-20">
<<<<<<< HEAD
          {produits.length === 0 && (
            <p className="text-red-500 text-sm font-medium self-center">
              Veuillez ajouter au moins un article pour continuer.
            </p>
          )}
          <button
            onClick={saveToProfile}
            disabled={produits.length === 0}
            className="flex-1 bg-blue-600 text-white font-black py-5 rounded-2xl shadow-xl hover:bg-blue-700 transition-all uppercase tracking-widest disabled:opacity-50 disabled:cursor-not-allowed"
=======
          <button
            onClick={saveToProfile}
            className="flex-1 bg-blue-600 text-white font-black py-5 rounded-2xl shadow-xl hover:bg-blue-700 transition-all uppercase tracking-widest"
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
          >
            Enregistrer Profil
          </button>
          <button
            onClick={generatePDF}
<<<<<<< HEAD
            disabled={produits.length === 0}
            className="flex-1 bg-green-600 text-white font-black py-5 rounded-2xl shadow-xl hover:bg-green-700 transition-all uppercase tracking-widest disabled:opacity-50 disabled:cursor-not-allowed"
=======
            className="flex-1 bg-green-600 text-white font-black py-5 rounded-2xl shadow-xl hover:bg-green-700 hover:border-none transition-all uppercase tracking-widest"
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
          >
            Télécharger PDF
          </button>
          <button
            onClick={() => window.print()}
<<<<<<< HEAD
            disabled={produits.length === 0}
            className="bg-gray-200 text-gray-700 font-black px-10 py-5 rounded-2xl hover:bg-gray-300 transition-all uppercase tracking-widest disabled:opacity-50 disabled:cursor-not-allowed"
=======
            className="bg-gray-200 text-gray-700 font-black px-10 py-5 rounded-2xl hover:bg-gray-300 hover:border-none transition-all uppercase tracking-widest"
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
          >
            Imprimer
          </button>
          <button
            onClick={downloadJSON}
<<<<<<< HEAD
            disabled={produits.length === 0}
            className="bg-gray-200 text-gray-700 font-black px-10 py-5 rounded-2xl hover:bg-gray-300 transition-all uppercase tracking-widest disabled:opacity-50 disabled:cursor-not-allowed"
=======
            className="bg-gray-200 text-gray-700 font-black px-10 py-5 rounded-2xl hover:bg-gray-300 hover:border-none transition-all uppercase tracking-widest"
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
          >
            JSON
          </button>
        </div>
      </div>
    </div>
  );
<<<<<<< HEAD
} 
=======
}
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
