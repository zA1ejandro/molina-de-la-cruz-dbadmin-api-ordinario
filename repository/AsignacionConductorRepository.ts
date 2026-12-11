import { AppDataSource } from "../config/data-source.js";
import { AsignacionConductor } from "../entity/AsignacionConductor.js";

export class AsignacionConductorRepository {
    private repository = AppDataSource.getRepository(AsignacionConductor);

    async create(datos: Partial<AsignacionConductor>) {
        return await this.repository.save(datos);
    }
}

export const asignacionConductorRepository = new AsignacionConductorRepository();