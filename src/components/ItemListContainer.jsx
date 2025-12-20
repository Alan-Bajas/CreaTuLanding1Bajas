import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { servicios } from "../data/servicios";

function ItemListContainer() {
  const [items, setItems] = useState([]);
  const { categoriaId } = useParams();

  useEffect(() => {
    const promesa = new Promise((resolve) => {
      setTimeout(() => {
        resolve(
          categoriaId
            ? servicios.filter(s => s.categoria === categoriaId)
            : servicios
        );
      }, 800);
    });

    promesa.then(respuesta => setItems(respuesta));
  }, [categoriaId]);

  return (
    <section style={{ padding: "40px" }}>
      <h2>Servicios disponibles</h2>

      {items.map(servicio => (
        <div key={servicio.id} style={{ marginBottom: "20px" }}>
          <h3>{servicio.nombre}</h3>
          <p>{servicio.descripcion}</p>

          <Link to={`/servicio/${servicio.id}`}>
            Ver detalle
          </Link>
        </div>
      ))}
    </section>
  );
}

export default ItemListContainer;
