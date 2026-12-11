import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany } from "typeorm";
import type { Relation } from "typeorm";
import { Corrida } from "./Corrida.js";
import { Equipaje } from "./Equipaje.js";

@Entity("Boleto")
export class Boleto {
    @PrimaryGeneratedColumn()
    id_boleto!: number;

    @Column({ type: "varchar", length: 100 })
    nombre_pasajero!: string;

    @Column({ type: "int" })
    asiento!: number;

    @Column({ type: "int" })
    orden_origen!: number;

    @Column({ type: "int" })
    orden_destino!: number;

    @Column({ type: "varchar", length: 20 })
    descuento!: string;

    @Column({ type: "decimal", precision: 10, scale: 2 })
    costo_boleto!: number;

    @Column({ type: "varchar", length: 20 })
    estado!: string;

    @Column({ type: "datetime", nullable: true })
    fecha_cancelacion!: Date | null;

    @Column({ type: "int" })
    id_corrida!: number;

    @ManyToOne(() => Corrida, (corrida) => corrida.boletos)
    @JoinColumn({ name: "id_corrida" })
    corrida!: Relation<Corrida>;

    @OneToMany(() => Equipaje, (equipaje) => equipaje.boleto)
    equipajes!: Equipaje[];
}