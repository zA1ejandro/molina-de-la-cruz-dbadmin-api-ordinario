import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import type { Relation } from "typeorm";
import { Autobus } from "./Autobus.js";
import { Corrida } from "./Corrida.js";

@Entity("AsignacionAutobus")
export class AsignacionAutobus {
    @PrimaryGeneratedColumn()
    id_asignacionAutobus!: number;

    @Column({ type: "int" })
    id_corrida!: number;

    @Column({ type: "int" })
    id_autobus!: number;

    @Column({ type: "varchar", length: 20 })
    estado_asignacion!: string;

    @ManyToOne(() => Corrida, (corrida) => corrida.asignaciones_autobus)
    @JoinColumn({ name: "id_corrida" })
    corrida!: Relation<Corrida>;

    @ManyToOne(() => Autobus, (autobus) => autobus.asignaciones)
    @JoinColumn({ name: "id_autobus" })
    autobus!: Relation<Autobus>;
}