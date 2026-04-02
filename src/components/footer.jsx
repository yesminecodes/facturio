import logo from "../assets/facturio.png";
import { FaGithub, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";

<<<<<<< HEAD
const sections = [
  /*un tableau d'objets et chaque collone contient un titre et des liens*/
  {
    title: "Liens rapides",
    links: [
      { label: "Accueil", url: "/" },
      { label: "Fonctionnalités", url: "#features" },
      { label: "Contact", url: "#footer" },
      { label: "Connexion", url: "/signin" },
    ],
  },
  {
    title: "Contactez-nous",
    links: [{ label: "Email", url: "mailto:ghodhbaneyesmine0@gmail.com" }],
  },
  {
    title: "Support",
    links: [{ label: "FAQ" }, { label: "Assistance" }],
  },
];

const socials = [FaInstagram, FaLinkedin, FaTwitter, FaGithub];

export default function Footer() {
  /*un composant footer que je peux utiliser au besoin dans mon application*/

  return (
    <footer
      className="bg-white border-t border-black/8 mt-[100px]" /*since react uses js and class is a reserved word, we use className instead to apply css classes to our elements*/
=======
export default function Footer() {
  const sections = [
    {
      title: "Liens rapides",
      links: [
        { label: "Accueil", url: "/" },
        { label: "Fonctionnalités", url: "#features" },
        { label: "Contact", url: "#footer" },
        { label: "Connexion", url: "/signin" },
      ],
    },
    {
      title: "Contactez-nous",
      links: [{ label: "Email", url: "mailto:ghodhbaneyesmine0@gmail.com" }],
    },
    {
      title: "Support",
      links: [{ label: "FAQ" }, { label: "Assistance" }],
    },
  ];

  const socials = [FaInstagram, FaLinkedin, FaTwitter, FaGithub];

  return (
    <footer
      className="bg-white border-t border-black/8 mt-[100px]"
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
      style={{ fontFamily: "Instrument sans" }}
      id="footer"
    >
      <div className="flex flex-wrap justify-between items-start pt-[80px] pb-[60px] px-[10%] max-w-[1400px] mx-auto">
        <div className="flex flex-col gap-[15px] max-w-[300px]">
          <span className="flex items-center gap-[12px]">
            <img src={logo} alt="Logo" className="h-12 w-12" />
<<<<<<< HEAD
            <h1 className="text-[#2C3E50] font-bold text-[32px] tracking-tighter">
=======
            <h1
              className="text-[#2C3E50] font-bold text-[32px]"
              style={{ letterSpacing: "-1px" }}
            >
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
              Facturio
            </h1>
          </span>

          <div className="flex gap-[20px] mt-[10px]">
<<<<<<< HEAD
            {socials.map(
              (Icon, i /*for each Icon in socials create an <a> element*/) => (
                <a
                  key={
                    i
                  } /*since we are in a loop we need to provide a unique key for each element to help React identify which items have changed, here we use the index i*/
                  href="#"
                  className="text-black/50 hover:text-[#2C3E50] hover:opacity-100 transition-all duration-300 transform hover:-translate-y-1"
                >
                  <Icon size={24} />
                </a>
              ),
            )}
=======
            {socials.map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="text-black/50 hover:text-[#2C3E50] hover:opacity-100 transition-all duration-300 transform hover:-translate-y-1"
              >
                <Icon size={24} />
              </a>
            ))}
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
          </div>
        </div>

        <nav className="flex gap-[80px] flex-wrap">
<<<<<<< HEAD
          {sections.map(
            (
              section,
              i /*for each section in Sections create a <div> element*/,
            ) => (
              <div key={i}>
                <h4 className="text-[14px] font-bold uppercase tracking-[1px] text-[#888] mb-[25px]">
                  {section.title}
                </h4>
                <ul className="list-none p-0 m-0">
                  {section.links.map(
                    (
                      link,
                      j /*for each link in section create an <li> element*/,
                    ) => (
                      <li
                        key={j}
                        className="mb-[12px] font-medium text-[16px] text-[#444] cursor-pointer opacity-50"
                      >
                        <a
                          href={link.url}
                          className="no-underline text-current"
                        >
                          {link.label}
                        </a>
                      </li>
                    ),
                  )}
                </ul>
              </div>
            ),
          )}
=======
          {sections.map((section, i) => (
            <div key={i}>
              <h4 className="text-[14px] font-bold uppercase tracking-[1px] text-[#888] mb-[25px]">
                {section.title}
              </h4>
              <ul className="list-none p-0 m-0">
                {section.links.map((link, j) => (
                  <li
                    key={j}
                    className="mb-[12px] font-medium text-[16px] text-[#444] cursor-pointer opacity-50"
                  >
                    <a href={link.url} className="no-underline text-current">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
        </nav>
      </div>

      <div className="text-center px-[30px] py-[30px] text-[14px] font-medium border-t border-black/5 text-[#999]">
        <p>© 2026 Facturio. Tous droits réservés.</p>
      </div>
    </footer>
  );
}
