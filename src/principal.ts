import readlineSync from "readline-sync";
import { lista, guardar } from "./registros.js";
import { Incidente } from "./modelos.js";

function crear(): void {
  const titulo = readlineSync.question("Titulo: ");
  const descripcion = readlineSync.question("Descripcion: ");
  const reportadoPor = readlineSync.question("Reportado por: ");
  const prioridadInput = readlineSync.question("Prioridad (baja, media, alta): ").toLowerCase();

  let prioridad: "baja" | "media" | "alta";
  if (prioridadInput === "baja" || prioridadInput === "media" || prioridadInput === "alta") {
    prioridad = prioridadInput;
  } else {
    console.log("Prioridad invalida, se asigna 'baja'.");
    prioridad = "baja";
  }

  const nuevo: Incidente = {
    id: lista.length + 1,
    titulo,
    descripcion,
    reportadoPor,
    prioridad,
    estado: "abierto",
    creacion: new Date(),
  };

  guardar(nuevo);
}

function actualizar(): void {
  const id = Number(readlineSync.question("ID del incidente: "));
  const incidente = lista.find(i => i.id === id);

  if (!incidente) {
    console.log("Incidente no encontrado.");
    return;
  }

  console.log(incidente);
  const nuevoEstado = readlineSync.question("Nuevo estado (abierto, en progreso, resuelto): ").toLowerCase();

  if (nuevoEstado === "abierto" || nuevoEstado === "en progreso" || nuevoEstado === "resuelto") {
    incidente.estado = nuevoEstado;
    console.log("Estado actualizado correctamente.");
  } else {
    console.log("Estado invalido.");
  }
}

function menu(): void {
  while (true) {
    console.log("\n--- Sistema de Incidentes ---");
    console.log("1. Ingresar incidente");
    console.log("2. Mostrar/Actualizar incidente");
    console.log("3. Salir");

    const opcion = readlineSync.question("Opcion: ");

    switch (opcion) {
      case "1":
        crear();
        break;
      case "2":
        actualizar();
        break;
      case "3":
        console.log(" ");
        console.log("Programa finalizado.");
        return;
      default:
        console.log("Esta opcion no existe.");
    }
  }
}

menu();