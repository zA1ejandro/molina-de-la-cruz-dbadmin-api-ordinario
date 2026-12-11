import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import type { Relation } from "typeorm";
import { Equipaje } from "./Equipaje.js";

@Entity("HistorialEquipaje")
export class HistorialEquipaje {
    @PrimaryGeneratedColumn()
    id_historialEquipaje!: number;

    @Column({ type: "int" })
    id_equipaje!: number;

    @Column({ type: "varchar", length: 30 })
    estado_anterior!: string;

    @Column({ type: "varchar", length: 30 })
    estado_nuevo!: string;

    @Column({ type: "datetime" })
    fecha_cambio!: Date;

    @Column({ type: "varchar", length: 255, nullable: true })
    observacion!: string | null;

    @ManyToOne(() => Equipaje, (equipaje) => equipaje.historial)
    @JoinColumn({ name: "id_equipaje" })
    equipaje!: Relation<Equipaje>;
}