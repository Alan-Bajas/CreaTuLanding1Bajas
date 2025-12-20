import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section style={{ padding: "40px", textAlign: "center" }}>
      <h2>Página no encontrada</h2>
      <p>La ruta que intentas visitar no existe.</p>
      <Link to="/">Volver al inicio</Link>
    </section>
  );
}

export default NotFound;
