import Header from "../components/header";
import Footer from "../components/footer";

export default function HomeLayout({ children }) { /*{ children } : c’est la prop spéciale “children” de React. Cela représente tout ce qui est placé à l’intérieur du composant <HomeLayout>.*/
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
