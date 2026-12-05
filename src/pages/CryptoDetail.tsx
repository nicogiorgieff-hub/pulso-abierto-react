import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { obtenerPreciosCripto } from "../services/cryptoService";

const monedas = {
  "1": { nombre: "Bitcoin", simbolo: "BTC", clave: "bitcoin" as const },
  "2": { nombre: "Ethereum", simbolo: "ETH", clave: "ethereum" as const },
  "3": { nombre: "Solana", simbolo: "SOL", clave: "solana" as const },
};

function CryptoDetail() {
  const { id } = useParams();

  const moneda = id ? monedas[id as keyof typeof monedas] : undefined;

  const [precio, setPrecio] = useState<number | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!moneda) return;

    obtenerPreciosCripto()
      .then((datos) => {
        setPrecio(datos[moneda.clave].usd);
      })
      .catch(() => {
        setError("No se pudo obtener el precio.");
      });
  }, [id]);

  if (!moneda) {
    return (
      <div>
        <h2>Criptomoneda no encontrada</h2>
        <Link to="/">Volver al inicio</Link>
      </div>
    );
  }

  return (
    <div>
      <h2>Detalle de criptomoneda</h2>

      <h3>{moneda.nombre} ({moneda.simbolo})</h3>

      {precio !== null ? (
        <p>Precio actual: USD {precio.toLocaleString("es-AR")}</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <p>Cargando precio...</p>
      )}

      <Link to="/">Volver al inicio</Link>
    </div>
  );
}

export default CryptoDetail;