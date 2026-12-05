import { z } from "zod";

export const cryptoSchema = z.object({
  nombre: z.string(),
  simbolo: z.string(),
  precio: z.number().positive(),
});
export const formularioSchema = z.object({
  busqueda: z.string()
    .trim()
    .min(3, "Ingresá al menos 3 caracteres"),

  filtro: z.enum(["todas", "favoritas"]),
});