import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Anden } from "./Anden.js";
import { ParadaIntermedia } from "./ParadaIntermedia.js";

@Entity("Terminal")
export class Terminal {
    @PrimaryGeneratedColumn()
    id_terminal!: number;

    @Column({ type: "varchar", length: 100 })
    nombre_terminal!: string;

    @Column({ type: "varchar", length: 150 })
    ubicacion_terminal!: string;

    @OneToMany(() => ParadaIntermedia, (paradaIntermedia) => paradaIntermedia.terminal)
    paradas!: ParadaIntermedia[];

    @OneToMany(() => Anden, (anden) => anden.terminal)
    andenes!: Anden[];
}