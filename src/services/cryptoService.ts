export interface CryptoPrices {
  bitcoin: {
    usd: number;
  };
  ethereum: {
    usd: number;
  };
  solana: {
    usd: number;
  };
}

const API_URL =
  "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd";

export async function obtenerPreciosCripto(): Promise<CryptoPrices> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Error al consultar CoinGecko");
  }

  const data: CryptoPrices = await response.json();

  return data;
}