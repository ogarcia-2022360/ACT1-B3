"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const readline_sync_1 = __importDefault(require("readline-sync"));
const registros_js_1 = require("./registros.js");
function crear() {
    const titulo = readline_sync_1.default.question("Titulo: ");
    const descripcion = readline_sync_1.default.question("Descripcion: ");
    const reportadoPor = readline_sync_1.default.question("Reportado por: ");
    const prioridadInput = readline_sync_1.default.question("Prioridad (baja, media, alta): ").toLowerCase();
    let prioridad;
    if (prioridadInput === "baja" || prioridadInput === "media" || prioridadInput === "alta") {
        prioridad = prioridadInput;
    }
    else {
        console.log("Prioridad invalida, se asigna 'baja'.");
        prioridad = "baja";
    }
    const nuevo = {
        id: registros_js_1.lista.length + 1,
        titulo,
        descripcion,
        reportadoPor,
        prioridad,
        estado: "abierto",
        creacion: new Date(),
    };
    (0, registros_js_1.guardar)(nuevo);
}
function actualizar() {
    const id = Number(readline_sync_1.default.question("ID del incidente: "));
    const incidente = registros_js_1.lista.find(i => i.id === id);
    if (!incidente) {
        console.log("Incidente no encontrado.");
        return;
    }
    console.log(incidente);
    const nuevoEstado = readline_sync_1.default.question("Nuevo estado (abierto, en progreso, resuelto): ").toLowerCase();
    if (nuevoEstado === "abierto" || nuevoEstado === "en progreso" || nuevoEstado === "resuelto") {
        incidente.estado = nuevoEstado;
        console.log("Estado actualizado correctamente.");
    }
    else {
        console.log("Estado invalido.");
    }
}
function menu() {
    while (true) {
        console.log("\n--- Sistema de Incidentes ---");
        console.log("1. Ingresar incidente");
        console.log("2. Mostrar/Actualizar incidente");
        console.log("3. Salir");
        const opcion = readline_sync_1.default.question("Opcion: ");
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
//# sourceMappingURL=principal.js.map