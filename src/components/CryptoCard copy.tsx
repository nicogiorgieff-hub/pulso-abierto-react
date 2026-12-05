interface CryptoCardProps {
  nombre: string;
  simbolo: string;
  precio: number;
  favorita: boolean;
  onToggleFavorita: () => void;
}


function CryptoCard({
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
    </div>
  );
}

export default CryptoCard;