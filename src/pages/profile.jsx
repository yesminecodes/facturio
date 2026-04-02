import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import userPlaceholder from "../assets/user.webp";

export default function Profile() {
  const [userData, setUserData] = useState(null);
  const [factures, setFactures] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
<<<<<<< HEAD
    fetch(`http://localhost/backend/me.php`, {
      credentials: "include",
    }) /*vérifier si l'utilisateur est connecté*/
      .then((res) => res.json())
      .then((data) => {
        if (data.status !== "success") {
          navigate("/");
          return;
        }
        setUserData(data.user);

        return fetch(`http://localhost/backend/get_facture.php`, {
          credentials: "include",
        }); /*Récupérer les factures de l'utilisateur connecté*/
      })
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success")
          setFactures(
            data.factures || [],
          ); /*Si la récupération des factures est réussie, les données des factures sont stockées dans l'état factures. Si aucune facture n'est trouvée, un tableau vide est utilisé par défaut.*/
        setIsLoading(
          false,
        ); /*Indique que le chargement est terminé, que ce soit en cas de succès ou d'échec de la récupération des factures. Cela permet d'afficher les données ou un message d'erreur approprié dans l'interface utilisateur.*/
=======
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      navigate("/");
      return;
    }

    setUserData(user);

    fetch(`http://localhost/backend/get_facture.php?user_id=${user.id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success") {
          setFactures(data.factures || []);
        }
        setIsLoading(false);
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
      })
      .catch((err) => {
        console.error(err);
        setIsLoading(false);
      });
  }, [navigate]);

  const handleLogout = () => {
<<<<<<< HEAD
    fetch(`http://localhost/backend/logout.php`, {
      credentials: "include",
    }) /*Envoyer une requête au serveur pour déconnecter l'utilisateur en utilisant les informations d'identification de la session actuelle.*/
      .then(() => {
        localStorage.removeItem("produits"); /*efface les produits sauvegardés lors de la déconnexion*/
        window.dispatchEvent(
          new Event("auth-change"),
        ); /*Après la déconnexion, un événement personnalisé "auth-change" est déclenché pour informer les autres parties de l'application que l'état d'authentification a changé*/
        navigate("/");
      });
=======
    localStorage.removeItem("user");
    navigate("/");
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
  };

  const handleDelete = (id) => {
    if (!id) return;
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer ce document ?"))
      return;

<<<<<<< HEAD
    fetch(`http://localhost/backend/delete.php`, {
      method:
        "POST" /*Indique que la requête utilise la méthode POST, ce qui signifie que des données sont envoyées au serveur pour être traitées (dans ce cas, l'identifiant du document à supprimer).*/,
      headers: {
        "Content-Type": "application/json",
      } /*Spécifie que le corps de la requête est au format JSON, ce qui permet au serveur de comprendre comment interpréter les données envoyées.*/,
      credentials:
        "include" /*Inclut les informations d'identification de la session actuelle dans la requête, ce qui est nécessaire pour que le serveur puisse authentifier l'utilisateur et autoriser la suppression du document.*/,
      body: JSON.stringify({
        id,
      }) /*Le corps de la requête contient un objet JSON avec l'identifiant du document à supprimer. JSON.stringify() est utilisé pour convertir l'objet JavaScript en une chaîne JSON avant de l'envoyer au serveur.*/,
=======
    fetch("http://localhost/backend/delete.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success") {
          setFactures((prev) => prev.filter((f) => f.id !== id));
        }
      })
      .catch((err) => console.error("Erreur:", err));
  };

  if (!userData && !isLoading) return null;

  return (
    <div className="bg-white pt-24 px-6 md:px-20 flex flex-col items-center pb-20">
      <div className="bg-white rounded-2xl shadow-lg flex flex-col md:flex-row w-full max-w-5xl p-8 gap-8 mb-8 relative">
        <button
          onClick={handleLogout}
          className="absolute top-6 right-6 flex items-center gap-2 px-4 py-2 text-sm font-bold text-red-700 bg-red-300 border-red-700 hover:bg-red-700 hover:text-white hover:border-none rounded-xl transition-all"
        >
<<<<<<< HEAD
=======
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
            />
          </svg>
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
          Déconnexion
        </button>

        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-4 min-w-[180px]">
          <img
            src={userPlaceholder}
            alt="User"
            className="w-36 h-36 rounded-full object-cover border-4 border-gray-200"
          />
        </div>

        <div className="flex-1 flex flex-col justify-center">
          <h1 className="text-4xl font-bold text-black uppercase tracking-tight">
            {userData?.prenom} {userData?.nom}
          </h1>
<<<<<<< HEAD
          <div className="flex flex-wrap gap-8 mt-4">
            <div className="bg-gray-50 px-4 py-2 rounded-xl border border-gray-100">
              <div className="text-2xl font-black text-gray-800">
                {factures.length}
              </div>
              <div className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">
                Documents
              </div>
            </div>
=======
          <p className="text-gray-500 font-medium">{userData?.email}</p>
          <div className="flex flex-wrap gap-8 mt-4">
            <StatItem label="Documents" count={factures.length} />
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
          </div>
        </div>
      </div>

      <div className="text-black w-full max-w-5xl space-y-4">
        {isLoading ? (
          <p className="text-center text-gray-400">
            Chargement de vos documents...
          </p>
        ) : factures.length === 0 ? (
          <div className="text-center p-10 bg-white rounded-2xl border-2 border-dashed">
            <p className="text-gray-400">Aucun document enregistré.</p>
          </div>
        ) : (
          factures.map((f) => (
            <div
              key={f.id}
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4 relative group transition-all hover:shadow-md"
            >
              <button
                onClick={() => handleDelete(f.id)}
                className="absolute top-4 right-4 p-2 text-gray-300 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all opacity-0 group-hover:opacity-100"
              >
<<<<<<< HEAD
                supprimer
=======
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
              </button>

              <div className="flex justify-between items-start border-b border-gray-50 pb-3">
                <div>
                  <h2 className="text-lg font-black text-[#2C3E50] uppercase leading-tight">
                    {f.type} N° {f.docMeta?.numero}
                  </h2>
                  <p className="text-xs text-gray-400">
                    Date: {f.docMeta?.date}
                  </p>
                </div>
                <div className="text-right pr-8">
                  <p className="font-bold text-blue-600 leading-none text-xl">
<<<<<<< HEAD
                    {Number(f.totals?.total || 0).toFixed(3)}{" "}
                    <span className="text-[10px]">DT</span>
                  </p>
                  <p className="text-[10px] text-gray-400 uppercase font-bold mt-1">
                    Total
=======
                    {Number(f.totals?.totalTTC || 0).toFixed(3)}{" "}
                    <span className="text-[10px]">DT</span>
                  </p>
                  <p className="text-[10px] text-gray-400 uppercase font-bold mt-1">
                    Total TTC
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-[13px]">
                <div>
                  <p className="text-gray-400 font-bold uppercase text-[9px] mb-0.5 tracking-widest">
                    Émetteur
                  </p>
                  <p className="font-bold text-gray-700">{f.societe?.nom}</p>
                </div>
                <div className="text-right">
                  <p className="text-gray-400 font-bold uppercase text-[9px] mb-0.5 tracking-widest">
                    Client
                  </p>
                  <p className="font-bold text-gray-700">{f.client?.nom}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
<<<<<<< HEAD
=======

function StatItem({ label, count }) {
  return (
    <div className="bg-gray-50 px-4 py-2 rounded-xl border border-gray-100">
      <div className="text-2xl font-black text-gray-800">{count}</div>
      <div className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">
        {label}
      </div>
    </div>
  );
}
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
