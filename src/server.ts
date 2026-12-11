import "reflect-metadata";
import "dotenv/config";
import app from "./app.js";
import { AppDataSource } from "../config/data-source.js";

const PORT = process.env.PORT || 3000;

AppDataSource.initialize()
    .then(() => {
        console.log("Base de datos conectada");
        app.listen(PORT, () => {
            console.log(`Servidor corriendo en http://localhost:${PORT}`);
        });
    })
    .catch((error) => console.error("Error al conectar la BD:", error));