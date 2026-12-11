import { AppDataSource } from "../config/data-source.js";
import { AsignacionAnden } from "../entity/AsignacionAnden.js";

export class AsignacionAndenRepository {
    private repository = AppDataSource.getRepository(AsignacionAnden);

    async create(datos: Partial<AsignacionAnden>) {
        return await this.repository.save(datos);
    }
}

export const asignacionAndenRepository = new AsignacionAndenRepository();