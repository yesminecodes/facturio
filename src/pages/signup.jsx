<<<<<<< HEAD
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

/* on peut aussi écrire export const Signup = () => { ... } */
export default function Signup () {
=======
import { Link } from "react-router-dom";
import { useState } from "react";

export default function Signup() {
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [type, setType] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
<<<<<<< HEAD
  const Navigate = useNavigate();
=======
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { nom, prenom, type, email, pass };

<<<<<<< HEAD
    fetch(`http://localhost/backend/comptes.php`, {
=======
    fetch("http://localhost/backend/comptes.php", {
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success") {
          setStatus("success");
          setMessage("Votre inscription est réussie!");
<<<<<<< HEAD
          setTimeout(() => {
          Navigate("/signin");
          }, 2000);
=======
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
        } else {
          setStatus("error");
          setMessage(data.message || "Une erreur est survenue");
        }
      })
      .catch(() => {
        setStatus("error");
        setMessage("Impossible de contacter le serveur");
      });
  };

  return (
    <div
      className="bg-[#2C3E50] min-h-screen flex items-center justify-center py-10"
      style={{ fontFamily: "Inter" }}
    >
      <form
        className="w-full space-y-5 max-w-md mx-auto bg-white p-8 rounded-3xl shadow-xl border border-gray-100 transition-all hover:shadow-2xl"
        onSubmit={handleSubmit}
      >
        <header>
          <h3 className="text-xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
            Créer un compte
          </h3>
          <p className="text-gray-400 text-sm mt-1">
            Veuillez remplir vos informations
          </p>
        </header>

        <div className="space-y-4">
          <div>
            <label
              htmlFor="nom"
              className="block text-sm font-semibold text-gray-700"
            >
              Nom
            </label>
            <input
              type="text"
              id="nom"
              placeholder="nom"
              value={nom}
              onChange={(e) => setNom(e.target.value)}
              className="text-black mt-2 block w-full px-4 py-3 border border-gray-200 rounded-2xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#2C3E50] focus:border-transparent outline-none transition-all duration-200 shadow-sm"
            />
          </div>

          <div>
            <label
              htmlFor="prenom"
              className="block text-sm font-semibold text-gray-700"
            >
              Prénom
            </label>
            <input
              type="text"
              id="prenom"
              placeholder="prénom"
              value={prenom}
              onChange={(e) => setPrenom(e.target.value)}
              className="text-black mt-2 block w-full px-4 py-3 border border-gray-200 rounded-2xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#2C3E50] focus:border-transparent outline-none transition-all duration-200 shadow-sm"
            />
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label
              htmlFor="type"
              className="block text-sm font-semibold text-gray-700"
            >
              Type d'activité
            </label>
            <input
              type="text"
              id="type"
              placeholder="(entrepreriat, freelance, ..)"
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="text-black mt-2 block w-full px-4 py-3 border border-gray-200 rounded-2xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#2C3E50] focus:border-transparent outline-none transition-all duration-200 shadow-sm"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-gray-700"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="nom@entreprise.fr"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="text-black mt-2 block w-full px-4 py-3 border border-gray-200 rounded-2xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#2C3E50] focus:border-transparent outline-none transition-all duration-200 shadow-sm"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-semibold text-gray-700"
            >
              Mot de passe
            </label>
            <input
              type="password"
              id="password"
              placeholder="••••••••"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              className="text-black mt-2 block w-full px-4 py-3 border border-gray-200 rounded-2xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#2C3E50] focus:border-transparent outline-none transition-all duration-200 shadow-sm"
            />
          </div>
        </div>

        {message && (
          <div
            className={`p-3 rounded-xl text-sm font-medium ${status === "success" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
          >
            {message}
          </div>
        )}

        <footer className="space-y-4">
          <button
            type="submit"
            className="w-full py-3 text-sm font-bold text-white bg-[#2C3E50] rounded-2xl hover:border-none"
          >
            S'inscrire
          </button>

          <div className="text-center">
            <p className="text-sm text-gray-500">
              Vous avez déjà un compte?
              <Link to="/signin" className="ml-1 font-semibold text-[#2C3E50]">
                Connectez-vous
              </Link>
            </p>
          </div>
        </footer>
      </form>
    </div>
  );
}
