import { BrowserRouter, Routes, Route } from 'react-router-dom';

import HomeLayout from './components/layout';
import Acceuil from './pages/acceuil.jsx';
import Signin from "./pages/signin.jsx";
import Signup from "./pages/signup.jsx";
import Form from "./pages/form.jsx";
import Ajout from "./pages/ajout.jsx";
import Profile from './pages/profile.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={
            <HomeLayout>
              <Acceuil />
            </HomeLayout>
          }
        />
          <Route path="/signin" element={<Signin />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/form" element={
              <HomeLayout>
                  <Form />
              </HomeLayout>
          }
          />
          <Route path="/ajout" element={
              <HomeLayout>
                  <Ajout />
              </HomeLayout>
          }
          />
          <Route path="/profile" element={
              <HomeLayout>
                  <Profile />
              </HomeLayout>
          }
          />
      </Routes>
    </BrowserRouter>
  );
}
