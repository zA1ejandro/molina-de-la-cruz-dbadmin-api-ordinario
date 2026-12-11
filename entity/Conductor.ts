import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { AsignacionConductor } from "./AsignacionConductor.js";

@Entity("Conductor")
export class Conductor {
    @PrimaryGeneratedColumn()
    id_conductor!: number;

    @Column({ type: "varchar", length: 100 })
    nombre!: string;

    @Column({ type: "varchar", length: 20 })
    licencia!: string;

    @Column({ type: "datetime" })
    caducidad_licencia!: Date;

    @OneToMany(() => AsignacionConductor, (asignacionConductor) => asignacionConductor.conductor)
    asignaciones!: AsignacionConductor[];
}