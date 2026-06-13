// Interfaz que representa una fila de la tabla de incidentes
import { Prioridad, Estado } from "./categorias.js";

export interface Incidente {
  readonly id: number;
  titulo: string;
  descripcion: string;
  reportadoPor: string;
  prioridad: Prioridad;
  estado: Estado;
  creacion: Date;
}