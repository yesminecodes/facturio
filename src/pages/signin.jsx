import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Signin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
<<<<<<< HEAD
=======
    const data = { email, pass };
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8

    fetch("http://localhost/backend/signin.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
<<<<<<< HEAD
      credentials: "include",
      body: JSON.stringify({ email, pass }),
=======
      body: JSON.stringify(data),
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success") {
<<<<<<< HEAD
=======
          localStorage.setItem(
            "user",
            JSON.stringify({
              id: data.id,
              nom: data.nom,
              prenom: data.prenom,
              email: data.email,
            }),
          );

>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
          navigate("/form");
        } else {
          setStatus("error");
          setMessage(data.message || "Email ou mot de passe incorrect");
        }
      })
      .catch(() => {
        setStatus("error");
        setMessage("Impossible de contacter le serveur");
      });
  };
<<<<<<< HEAD
  
=======

>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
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
            Se connecter
          </h3>
          <p className="text-gray-400 text-sm mt-1">
            Veuillez remplir vos informations
          </p>
        </header>

        <div className="space-y-4">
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
              className="text-black mt-2 block w-full px-4 py-3 border border-gray-200 rounded-2xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#2C3E50] outline-none transition-all duration-200 shadow-sm"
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
              className="text-black mt-2 block w-full px-4 py-3 border border-gray-200 rounded-2xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#2C3E50] outline-none transition-all duration-200 shadow-sm"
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
<<<<<<< HEAD
            className="w-full py-3 text-sm font-bold text-white bg-[#2C3E50] rounded-2xl hover:border-none" 
=======
            className="w-full py-3 text-sm font-bold text-white bg-[#2C3E50] rounded-2xl hover:border-none"
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
          >
            Se connecter
          </button>

          <div className="text-center">
            <p className="text-sm text-gray-500">
              Vous n'avez pas un compte?
              <Link to="/signup" className="ml-1 font-semibold text-[#2C3E50]">
                Inscrivez-vous
              </Link>
            </p>
          </div>
        </footer>
      </form>
    </div>
  );
}
