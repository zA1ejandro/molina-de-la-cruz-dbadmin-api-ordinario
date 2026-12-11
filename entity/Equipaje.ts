import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany } from "typeorm";
import type { Relation } from "typeorm";
import { Boleto } from "./Boleto.js";
import { Corrida } from "./Corrida.js";
import { HistorialEquipaje } from "./HistorialEquipaje.js";

@Entity("Equipaje")
export class Equipaje {
    @PrimaryGeneratedColumn()
    id_equipaje!: number;

    @Column({ type: "varchar", length: 50, unique: true })
    codigo_talon!: string;

    @Column({ type: "decimal", precision: 6, scale: 2 })
    peso!: number;

    @Column({ type: "varchar", length: 255 })
    descripcion!: string;

    @Column({ type: "varchar", length: 30 })
    estado!: string;

    @Column({ type: "datetime" })
    fecha!: Date;

    @Column({ type: "boolean", default: false })
    validado_por_talon!: boolean;

    @Column({ type: "datetime", nullable: true })
    fecha_entrega!: Date | null;

    @Column({ type: "int" })
    id_boleto!: number;

    @Column({ type: "int" })
    id_corrida!: number;

    @ManyToOne(() => Boleto, (boleto) => boleto.equipajes)
    @JoinColumn({ name: "id_boleto" })
    boleto!: Relation<Boleto>;

    @ManyToOne(() => Corrida, (corrida) => corrida.equipajes)
    @JoinColumn({ name: "id_corrida" })
    corrida!: Relation<Corrida>;

    @OneToMany(() => HistorialEquipaje, (historialEquipaje) => historialEquipaje.equipaje)
    historial!: HistorialEquipaje[];
}