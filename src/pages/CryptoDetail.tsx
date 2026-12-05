import { useParams, Link } from 'react-router-dom'

function CryptoDetail() {
  const { id } = useParams()

  return (
    <div>
      <h2>Detalle de criptomoneda</h2>
      <p>ID de la criptomoneda: {id}</p>
      <Link to="/">Volver al inicio</Link>
    </div>
  )
}

export default CryptoDetail