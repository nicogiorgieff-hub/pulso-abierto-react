import { Link } from "react-router-dom";
interface CryptoCardProps {
  id:number
  nombre: string;
  simbolo: string;
  precio: number;
  favorita: boolean;
  onToggleFavorita: () => void;
}


function CryptoCard({
  id,
  nombre,
  simbolo,
  precio,

  favorita,
  onToggleFavorita,
}: CryptoCardProps) {
  return (
    <div>
      <h3>{nombre} ({simbolo})</h3>
      <p>Precio: USD {precio.toLocaleString("es-AR")}</p>
      <button onClick={onToggleFavorita}>
  {favorita ? "★ Favorita" : "☆ Marcar favorita"}
</button>
<Link to={`/criptomonedas/${id}`}>
  Ver detalle
</Link>
    </div>
  );
}

export default CryptoCard;