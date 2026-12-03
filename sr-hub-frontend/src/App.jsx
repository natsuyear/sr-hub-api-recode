import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Vagas from "./pages/Vagas";
import Cursos from "./pages/Cursos";
import Usuarias from "./pages/Usuarias";
import Candidaturas from "./pages/Candidaturas";
import Sobre from "./pages/Sobre";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/vagas" element={<Vagas />} />
        <Route path="/cursos" element={<Cursos />} />
        <Route path="/usuarios" element={<Usuarias />} />
        <Route path="/candidaturas" element={<Candidaturas />} />
        <Route path="/sobre" element={<Sobre />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;