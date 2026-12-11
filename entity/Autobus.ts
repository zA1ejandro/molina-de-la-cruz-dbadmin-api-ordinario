import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { AsignacionAutobus } from "./AsignacionAutobus.js";

@Entity("Autobus")
export class Autobus {
    @PrimaryGeneratedColumn()
    id_autobus!: number;

    @Column({ type: "int" })
    numero_asientos!: number;

    @Column({ type: "varchar", length: 20 })
    licencia_requerida!: string;

    @Column({ type: "varchar", length: 30 })
    estado_autobus!: string;

    @OneToMany(() => AsignacionAutobus, (asignacionAutobus) => asignacionAutobus.autobus)
    asignaciones!: AsignacionAutobus[];
}