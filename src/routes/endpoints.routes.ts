import { Router } from "express";
import {
    createCorrida,
    cancelarCorrida,
    asignarConductor,
    asignarAnden,
    createBoleto,
    cambiarAsiento,
    createEquipaje,
    updateEstadoEquipaje
} from "../controllers/endpoints.controller.js";

const router = Router();

router.post("/corridas", createCorrida);
router.patch("/corridas/:id/cancelar", cancelarCorrida);
router.post("/corridas/:id/asignar-conductor", asignarConductor);
router.post("/corridas/:id/asignar-anden", asignarAnden);
router.post("/boletos", createBoleto);
router.patch("/boletos/:id/cambiar-asiento", cambiarAsiento);
router.post("/boletos/:id/equipaje", createEquipaje);
router.patch("/equipaje/:id/estado", updateEstadoEquipaje);

export default router;