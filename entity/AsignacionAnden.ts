import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import type { Relation } from "typeorm";
import { Anden } from "./Anden.js";
import { Corrida } from "./Corrida.js";

@Entity("AsignacionAnden")
export class AsignacionAnden {
    @PrimaryGeneratedColumn()
    id_asignacionAnden!: number;

    @Column({ type: "int" })
    id_corrida!: number;

    @Column({ type: "int" })
    id_anden!: number;

    @Column({ type: "datetime" })
    hora_inicio_programada!: Date;

    @Column({ type: "datetime" })
    hora_fin_programada!: Date;

    @Column({ type: "datetime", nullable: true })
    hora_inicio_real!: Date | null;

    @Column({ type: "datetime", nullable: true })
    hora_fin_real!: Date | null;

    @Column({ type: "varchar", length: 20 })
    estado_ocupacion!: string;

    @ManyToOne(() => Corrida, (corrida) => corrida.asignaciones_anden)
    @JoinColumn({ name: "id_corrida" })
    corrida!: Relation<Corrida>;

    @ManyToOne(() => Anden, (anden) => anden.asignaciones)
    @JoinColumn({ name: "id_anden" })
    anden!: Relation<Anden>;
}