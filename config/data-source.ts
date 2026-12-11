import "reflect-metadata";
import { DataSource } from "typeorm";
import { Terminal } from "../entity/Terminal.js";
import { Ruta } from "../entity/Ruta.js";
import { ParadaIntermedia } from "../entity/ParadaIntermedia.js";
import { Corrida } from "../entity/Corrida.js";
import { Autobus } from "../entity/Autobus.js";
import { Conductor } from "../entity/Conductor.js";
import { Anden } from "../entity/Anden.js";
import { Boleto } from "../entity/Boleto.js";
import { Equipaje } from "../entity/Equipaje.js";
import { AsignacionAutobus } from "../entity/AsignacionAutobus.js";
import { AsignacionConductor } from "../entity/AsignacionConductor.js";
import { AsignacionAnden } from "../entity/AsignacionAnden.js";
import { HistorialEquipaje } from "../entity/HistorialEquipaje.js";

export const AppDataSource = new DataSource({
    type: "mysql",
    host: "localhost",
    port: 3307,
    username: "root",
    password: "secret",
    database: "rutamaya_db",
    synchronize: false,
    logging: true,
    entities: [
        Terminal, Ruta, ParadaIntermedia, Corrida, Autobus, Conductor, Anden,
        Boleto, Equipaje, AsignacionAutobus, AsignacionConductor, AsignacionAnden,
        HistorialEquipaje
    ],
    subscribers: [],
    migrations: [],
});