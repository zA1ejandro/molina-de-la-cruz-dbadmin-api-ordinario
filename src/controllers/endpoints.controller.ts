import { Request, Response } from "express";
import { corridaRepository } from "../../repository/CorridaRepository.js";
import { boletoRepository } from "../../repository/BoletoRepository.js";
import { equipajeRepository } from "../../repository/EquipajeRepository.js";
import { asignacionConductorRepository } from "../../repository/AsignacionConductorRepository.js";
import { asignacionAndenRepository } from "../../repository/AsignacionAndenRepository.js";

const manejarError = (error: any, resp: Response) => {
    if (error.driverError?.sqlState === "45000" || error.driverError?.code === "ER_NO_REFERENCED_ROW_2") {
        return resp.status(400).json({ message: error.driverError.sqlMessage, status: 400 });
    }
    console.error(error);
    return resp.status(500).json({ message: "Error del servidor", status: 500 });
};

export const createCorrida = async (req: Request, resp: Response) => {
    const { nombre_corrida, fecha_salida, fecha_llegada, tipoServicio, id_ruta } = req.body;
    try {
        const corrida = await corridaRepository.create({
            nombre_corrida, fecha_salida, fecha_llegada, tipoServicio, id_ruta,
            estado_corrida: "Programada"
        });
        return resp.status(201).json({ message: "Corrida creada", status: 201, data: corrida });
    } catch (error) {
        return manejarError(error, resp);
    }
};

export const cancelarCorrida = async (req: Request, resp: Response) => {
    const id = Number(req.params.id);
    try {
        const corrida = await corridaRepository.update(id, { estado_corrida: "Cancelada" });
        if (!corrida) {
            return resp.status(404).json({ message: "Corrida no encontrada", status: 404 });
        }
        return resp.json({ message: "Corrida cancelada", status: 200, data: corrida });
    } catch (error) {
        return manejarError(error, resp);
    }
};

export const asignarConductor = async (req: Request, resp: Response) => {
    const id_corrida = Number(req.params.id);
    const { id_conductor, rol } = req.body;
    try {
        const asignacion = await asignacionConductorRepository.create({
            id_corrida, id_conductor, rol, estado_asignacion: "Asignada"
        });
        return resp.status(201).json({ message: "Conductor asignado", status: 201, data: asignacion });
    } catch (error) {
        return manejarError(error, resp);
    }
};

export const asignarAnden = async (req: Request, resp: Response) => {
    const id_corrida = Number(req.params.id);
    const { id_anden, hora_inicio_programada, hora_fin_programada } = req.body;
    try {
        const asignacion = await asignacionAndenRepository.create({
            id_corrida, id_anden, hora_inicio_programada, hora_fin_programada,
            estado_ocupacion: "Programada"
        });
        return resp.status(201).json({ message: "Anden asignado", status: 201, data: asignacion });
    } catch (error) {
        return manejarError(error, resp);
    }
};

export const createBoleto = async (req: Request, resp: Response) => {
    const { nombre_pasajero, asiento, orden_origen, orden_destino, descuento, costo_boleto, id_corrida } = req.body;
    try {
        const boleto = await boletoRepository.create({
            nombre_pasajero, asiento, orden_origen, orden_destino, descuento, costo_boleto, id_corrida,
            estado: "Emitido"
        });
        return resp.status(201).json({ message: "Boleto creado", status: 201, data: boleto });
    } catch (error) {
        return manejarError(error, resp);
    }
};

export const cambiarAsiento = async (req: Request, resp: Response) => {
    const id = Number(req.params.id);
    const { asiento, orden_origen, orden_destino } = req.body;
    try {
        const boleto = await boletoRepository.update(id, { asiento, orden_origen, orden_destino });
        if (!boleto) {
            return resp.status(404).json({ message: "Boleto no encontrado", status: 404 });
        }
        return resp.json({ message: "Asiento actualizado", status: 200, data: boleto });
    } catch (error) {
        return manejarError(error, resp);
    }
};

export const createEquipaje = async (req: Request, resp: Response) => {
    const id_boleto = Number(req.params.id);
    const { codigo_talon, peso, descripcion } = req.body;
    try {
        const boleto = await boletoRepository.findById(id_boleto);
        if (!boleto) {
            return resp.status(404).json({ message: "Boleto no encontrado", status: 404 });
        }
        const equipaje = await equipajeRepository.create({
            codigo_talon, peso, descripcion,
            estado: "Documentado",
            fecha: new Date(),
            id_boleto,
            id_corrida: boleto.id_corrida
        });
        return resp.status(201).json({ message: "Equipaje documentado", status: 201, data: equipaje });
    } catch (error) {
        return manejarError(error, resp);
    }
};

export const updateEstadoEquipaje = async (req: Request, resp: Response) => {
    const id = Number(req.params.id);
    const { estado, validado_por_talon, fecha_entrega } = req.body;
    try {
        const equipaje = await equipajeRepository.update(id, { estado, validado_por_talon, fecha_entrega });
        if (!equipaje) {
            return resp.status(404).json({ message: "Equipaje no encontrado", status: 404 });
        }
        return resp.json({ message: "Estado actualizado", status: 200, data: equipaje });
    } catch (error) {
        return manejarError(error, resp);
    }
};