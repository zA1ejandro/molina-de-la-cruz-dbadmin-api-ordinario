import { AppDataSource } from "../config/data-source.js";
import { Equipaje } from "../entity/Equipaje.js";

export class EquipajeRepository {
    private repository = AppDataSource.getRepository(Equipaje);

    async create(datos: Partial<Equipaje>) {
        return await this.repository.save(datos);
    }

    async findById(id: number) {
        return await this.repository.findOneBy({ id_equipaje: id });
    }

    async update(id: number, datos: Partial<Equipaje>) {
        await this.repository.update(id, datos);
        return await this.findById(id);
    }
}

export const equipajeRepository = new EquipajeRepository();