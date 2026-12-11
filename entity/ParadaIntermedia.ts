import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import type { Relation } from "typeorm";
import { Ruta } from "./Ruta.js";
import { Terminal } from "./Terminal.js";

@Entity("ParadaIntermedia")
export class ParadaIntermedia {
    @PrimaryGeneratedColumn()
    id_paradaIntermedia!: number;

    @Column({ type: "int" })
    orden_ruta!: number;

    @Column({ type: "int" })
    distancia!: number;

    @Column({ type: "int" })
    duracion!: number;

    @Column({ type: "int" })
    id_terminal!: number;

    @Column({ type: "int" })
    id_ruta!: number;

    @ManyToOne(() => Terminal, (terminal) => terminal.paradas)
    @JoinColumn({ name: "id_terminal" })
    terminal!: Relation<Terminal>;

    @ManyToOne(() => Ruta, (ruta) => ruta.paradas)
    @JoinColumn({ name: "id_ruta" })
    ruta!: Relation<Ruta>;
}