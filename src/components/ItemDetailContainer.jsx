import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { servicios } from "../data/servicios";

function ItemDetailContainer() {
  const { servicioId } = useParams();
  const [servicio, setServicio] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    const promesa = new Promise((resolve) => {
      setTimeout(() => {
        const encontrado = servicios.find(
          (s) => s.id === servicioId
        );
        resolve(encontrado);
      }, 800);
    });

    promesa.then((res) => {
      setServicio(res);
      setLoading(false);
    });
  }, [servicioId]);

  if (loading) {
    return (
      <section style={{ padding: "40px", textAlign: "center" }}>
        <p>Cargando detalle del servicio...</p>
      </section>
    );
  }

  if (!servicio) {
    return (
      <section style={{ padding: "40px", textAlign: "center" }}>
        <p>Servicio no encontrado</p>
      </section>
    );
  }

  return (
    <section style={{ padding: "40px" }}>
      <h2>{servicio.nombre}</h2>
      <p>{servicio.detalle}</p>

      {/* Interfaz futura para carrito */}
      <button style={{ marginTop: "20px" }}>
        Agregar al carrito
      </button>
    </section>
  );
}

export default ItemDetailContainer;
