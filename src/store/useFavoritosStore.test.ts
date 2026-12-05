import { describe, it, expect, beforeEach } from 'vitest';
import { useFavoritosStore } from './useFavoritosStore';

describe('useFavoritosStore', () => {
  beforeEach(() => {
    useFavoritosStore.setState({ favoritos: [] });
  });

  it('debe iniciar sin favoritos', () => {
    expect(useFavoritosStore.getState().favoritos).toEqual([]);
  });

  it('debe agregar un favorito', () => {
    useFavoritosStore.getState().toggleFavorito(1);
    expect(useFavoritosStore.getState().favoritos).toContain(1);
  });

  it('debe eliminar un favorito', () => {
    useFavoritosStore.getState().toggleFavorito(1);
    useFavoritosStore.getState().toggleFavorito(1);
    expect(useFavoritosStore.getState().favoritos).not.toContain(1);
  });
});
