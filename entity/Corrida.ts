import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany } from "typeorm";
import type { Relation } from "typeorm";
import { AsignacionAnden } from "./AsignacionAnden.js";
import { AsignacionAutobus } from "./AsignacionAutobus.js";
import { AsignacionConductor } from "./AsignacionConductor.js";
import { Boleto } from "./Boleto.js";
import { Equipaje } from "./Equipaje.js";
import { Ruta } from "./Ruta.js";

@Entity("Corrida")
export class Corrida {
    @PrimaryGeneratedColumn()
    id_corrida!: number;

    @Column({ type: "varchar", length: 100 })
    nombre_corrida!: string;

    @Column({ type: "datetime" })
    fecha_salida!: Date;

    @Column({ type: "datetime" })
    fecha_llegada!: Date;

    @Column({ type: "varchar", length: 30 })
    tipoServicio!: string;

    @Column({ type: "varchar", length: 20 })
    estado_corrida!: string;

    @Column({ type: "int" })
    id_ruta!: number;

    @ManyToOne(() => Ruta, (ruta) => ruta.corridas)
    @JoinColumn({ name: "id_ruta" })
    ruta!: Relation<Ruta>;

    @OneToMany(() => Boleto, (boleto) => boleto.corrida)
    boletos!: Boleto[];

    @OneToMany(() => Equipaje, (equipaje) => equipaje.corrida)
    equipajes!: Equipaje[];

    @OneToMany(() => AsignacionAutobus, (asignacionAutobus) => asignacionAutobus.corrida)
    asignaciones_autobus!: AsignacionAutobus[];

    @OneToMany(() => AsignacionConductor, (asignacionConductor) => asignacionConductor.corrida)
    asignaciones_conductor!: AsignacionConductor[];

    @OneToMany(() => AsignacionAnden, (asignacionAnden) => asignacionAnden.corrida)
    asignaciones_anden!: AsignacionAnden[];
}