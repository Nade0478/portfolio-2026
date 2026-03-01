import { BrowserRouter, Routes, Route } from "react-router-dom";
import Menu from "./components/Menus";
import Footer from "./components/Footer";

import CV from "./pages/CV";
import Metiers from "./pages/Metiers";
import Details from "./pages/Details";
import Accueil from "./pages/Accueil"; // si tu as une page d'accueil
import Contact from "./pages/Contact"; // si tu as une page contact

export default function App() {
  return (
    <BrowserRouter>
      <Menu />

      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/cv" element={<CV />} />
        <Route path="/metiers" element={<Metiers />} />
        <Route path="/details/:id" element={<Details />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}
