import Header from "../components/header";
import Footer from "../components/footer";

<<<<<<< HEAD
export default function HomeLayout({ children }) { /*{ children } : c’est la prop spéciale “children” de React. Cela représente tout ce qui est placé à l’intérieur du composant <HomeLayout>.*/
=======
export default function HomeLayout({ children }) {
>>>>>>> a1dadf22b82c63d0f9d5bdb3a3fb667558f3fde8
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
