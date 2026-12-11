import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Corrida } from "./Corrida.js";
import { ParadaIntermedia } from "./ParadaIntermedia.js";

@Entity("Ruta")
export class Ruta {
    @PrimaryGeneratedColumn()
    id_ruta!: number;

    @Column({ type: "varchar", length: 100 })
    nombre_ruta!: string;

    @OneToMany(() => ParadaIntermedia, (paradaIntermedia) => paradaIntermedia.ruta)
    paradas!: ParadaIntermedia[];

    @OneToMany(() => Corrida, (corrida) => corrida.ruta)
    corridas!: Corrida[];
}