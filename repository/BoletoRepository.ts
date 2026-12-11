import { AppDataSource } from "../config/data-source.js";
import { Boleto } from "../entity/Boleto.js";

export class BoletoRepository {
    private repository = AppDataSource.getRepository(Boleto);

    async create(datos: Partial<Boleto>) {
        return await this.repository.save(datos);
    }

    async findById(id: number) {
        return await this.repository.findOneBy({ id_boleto: id });
    }

    async update(id: number, datos: Partial<Boleto>) {
        await this.repository.update(id, datos);
        return await this.findById(id);
    }
}

export const boletoRepository = new BoletoRepository();