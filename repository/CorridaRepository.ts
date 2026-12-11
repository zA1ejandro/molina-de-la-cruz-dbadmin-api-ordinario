import { AppDataSource } from "../config/data-source.js";
import { Corrida } from "../entity/Corrida.js";

export class CorridaRepository {
    private repository = AppDataSource.getRepository(Corrida);

    async create(datos: Partial<Corrida>) {
        return await this.repository.save(datos);
    }

    async findById(id: number) {
        return await this.repository.findOneBy({ id_corrida: id });
    }

    async update(id: number, datos: Partial<Corrida>) {
        await this.repository.update(id, datos);
        return await this.findById(id);
    }
}

export const corridaRepository = new CorridaRepository();