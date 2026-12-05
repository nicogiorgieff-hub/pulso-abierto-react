import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { obtenerPreciosCripto } from './cryptoService';

describe('obtenerPreciosCripto', () => {

  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('debe obtener correctamente los precios de las criptomonedas', async () => {
    const datos = {
      bitcoin: { usd: 95000 },
      ethereum: { usd: 3200 },
      solana: { usd: 180 },
    };

    vi.mocked(fetch).mockResolvedValueOnce(
      new Response(JSON.stringify(datos), { status: 200 })
    );

    const resultado = await obtenerPreciosCripto();

    expect(resultado).toEqual(datos);
  });

  it('debe mostrar un error si falla la consulta a CoinGecko', async () => {
    vi.mocked(fetch).mockResolvedValueOnce(
      new Response(null, { status: 500 })
    );

    await expect(obtenerPreciosCripto()).rejects.toThrow(
      'Error al consultar CoinGecko'
    );
  });

});