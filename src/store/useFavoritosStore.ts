import { create } from 'zustand';
import { persist } from 'zustand/middleware';
console.log('Store de favoritos iniciado');
interface FavoritosStore {
  favoritos: number[];
  toggleFavorito: (id: number) => void;
}

export const useFavoritosStore = create<FavoritosStore>()(
  persist(
    (set) => ({
      favoritos: [],

      toggleFavorito: (id) =>
        set((state) => ({
          favoritos: state.favoritos.includes(id)
            ? state.favoritos.filter((favoritoId) => favoritoId !== id)
            : [...state.favoritos, id],
        })),
    }),
    {
      name: 'crypto-favoritos',
    }
  )
);