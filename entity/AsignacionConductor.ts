import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import type { Relation } from "typeorm";
import { Conductor } from "./Conductor.js";
import { Corrida } from "./Corrida.js";

@Entity("AsignacionConductor")
export class AsignacionConductor {
    @PrimaryGeneratedColumn()
    id_asignacionConductor!: number;

    @Column({ type: "int" })
    id_corrida!: number;

    @Column({ type: "int" })
    id_conductor!: number;

    @Column({ type: "varchar", length: 20 })
    rol!: string;

    @Column({ type: "varchar", length: 20 })
    estado_asignacion!: string;

    @Column({ type: "datetime", nullable: true })
    fecha_liberacion!: Date | null;

    @ManyToOne(() => Corrida, (corrida) => corrida.asignaciones_conductor)
    @JoinColumn({ name: "id_corrida" })
    corrida!: Relation<Corrida>;

    @ManyToOne(() => Conductor, (conductor) => conductor.asignaciones)
    @JoinColumn({ name: "id_conductor" })
    conductor!: Relation<Conductor>;
}