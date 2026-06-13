// Arreglo que simula la tabla de incidentes
import { Incidente } from "./modelos.js";

export const lista: Incidente[] = [];

// Guarda un incidente en la lista
export function guardar(i: Incidente): void {
  lista.push(i);
  console.log(" ");
  console.log("Incidente guardado correctamente.");
}