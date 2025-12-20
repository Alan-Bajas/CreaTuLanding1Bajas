import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Home from "./pages/Home";
import Servicios from "./pages/Servicios";
import ItemDetailContainer from "./components/ItemDetailContainer";
import Portfolio from "./pages/Portfolio";
import Contacto from "./pages/Contacto";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <>
      <NavBar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/categoria/:categoriaId" element={<Servicios />} />
        <Route path="/servicio/:servicioId" element={<ItemDetailContainer />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
