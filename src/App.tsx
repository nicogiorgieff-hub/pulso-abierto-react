import './App.css'
import CryptoCard from './components/CryptoCard.tsx';
import { useState, useEffect } from 'react';
import Header from './components/Header';
import { cryptoSchema, formularioSchema } from "./validaciones";
import { Routes, Route } from 'react-router-dom'
import CryptoDetail from './pages/CryptoDetail.tsx'
import NotFound from './pages/NotFound'
import { obtenerPreciosCripto } from './services/cryptoService';
import type { CryptoPrices } from './services/cryptoService';
import { useFavoritosStore } from './store/useFavoritosStore';
const criptomonedas = [
  { id: 1, nombre: 'Bitcoin', simbolo: 'BTC', precio: 95000 },
  { id: 2, nombre: 'Ethereum', simbolo: 'ETH', precio: 3200 },
  { id: 3, nombre: 'Solana', simbolo: 'SOL', precio: 180 },
]
const criptomonedasValidadas = criptomonedas.filter((cripto) => {
  const resultado = cryptoSchema.safeParse(cripto);

  if (!resultado.success) {
    console.error("Criptomoneda inválida:", resultado.error);
    return false;
  }

  return true;
});
function App() {

 const [errorFormulario, setErrorFormulario] = useState('');
const [precios, setPrecios] = useState<CryptoPrices | null>(null);
const [busqueda, setBusqueda] = useState('');
const [filtro, setFiltro] = useState<'todas' | 'favoritas'>('todas');

const favoritos = useFavoritosStore((state) => state.favoritos);
const toggleFavorito = useFavoritosStore((state) => state.toggleFavorito);


useEffect(() => {
  obtenerPreciosCripto()
    .then((datos) => setPrecios(datos))
    .catch((error) =>
      console.error('Error al obtener precios:', error)
    );
}, []);
    
    





const validarFormulario = () => {
  const resultado = formularioSchema.safeParse({
    busqueda,
    filtro,
  });

  if (!resultado.success) {
    setErrorFormulario(resultado.error.issues[0].message);
    return false;
  }

  setErrorFormulario('');
  return true;
};
  


    const criptomonedasFiltradas = criptomonedasValidadas.filter((cripto) => {
  const coincideBusqueda = cripto.nombre
    .toLowerCase()
    .includes(busqueda.toLowerCase());

  const coincideFiltro =
    filtro === 'todas' || favoritos.includes(cripto.id);

  return coincideBusqueda && coincideFiltro;
});
  


return(
  <Routes>
  <Route path="/" element={
    
    <div>
      <Header/>

      <h2>Mercado de criptomonedas</h2>
<input

  type="text"
  placeholder="Buscar criptomoneda..."
  value={busqueda}
  onChange={(e) => setBusqueda(e.target.value)}
/>
<label htmlFor="filtro">Mostrar:</label>
<button onClick={validarFormulario} type="button">
  Validar búsqueda
</button>

{errorFormulario && (
  <p role="alert">{errorFormulario}</p>
)}
<select
  id="filtro"
  value={filtro}
  onChange={(e) => setFiltro(e.target.value as 'todas' | 'favoritas')}
>
  <option value="todas">Todas</option>
  <option value="favoritas">Favoritas</option>
</select>
<button onClick={() => setBusqueda('')}>
  Limpiar búsqueda
</button>



{criptomonedasFiltradas.map((cripto) => (
  <CryptoCard
    key={cripto.id}
    id={cripto.id}
    nombre={cripto.nombre}
    simbolo={cripto.simbolo}
    precio={
  precios
    ? precios[
        cripto.simbolo === 'BTC'
          ? 'bitcoin'
          : cripto.simbolo === 'ETH'
          ? 'ethereum'
          : 'solana'
      ].usd
    : cripto.precio
    }  
favorita={favoritos.includes(cripto.id)}
onToggleFavorita={() => toggleFavorito(cripto.id)}
/>


    


))}
{criptomonedasFiltradas.length === 0 && (
  <p>No se encontraron criptomonedas. Probá con otro nombre.</p>
)}
</div>
    } />
        <Route path="/criptomonedas/:id" element={<CryptoDetail />} />
        <Route path="*" element={<NotFound />} />
        </Routes>
        
  );
  
}


export default App;