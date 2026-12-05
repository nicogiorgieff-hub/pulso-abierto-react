// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import CryptoCard from './CryptoCard';
import { MemoryRouter } from "react-router-dom";
afterEach(() => {
  cleanup();
});

describe('CryptoCard', () => {
  it('debe mostrar los datos de la criptomoneda', () => {
   render(
  <MemoryRouter>
    <CryptoCard
      id={1}
      nombre="Bitcoin"
      simbolo="BTC"
      precio={95000}
      favorita={false}
      onToggleFavorita={() => {}}
    />
  </MemoryRouter>
);

    expect(screen.getByText(/Bitcoin/)).toBeTruthy();
    expect(screen.getByText(/Precio: USD/)).toBeTruthy();
  });

  it('debe permitir marcar una criptomoneda como favorita', () => {
    const funcionFavorito = vi.fn();

   render(
  <MemoryRouter>
    <CryptoCard
      id={2}
      nombre="Bitcoin"
      simbolo="BTC"
      precio={95000}
      favorita={false}
      onToggleFavorita={funcionFavorito}
    />
  </MemoryRouter>
);
    

    fireEvent.click(
      screen.getByRole('button', { name: /Marcar favorita/ })
    );

    expect(funcionFavorito).toHaveBeenCalled();
  });
});