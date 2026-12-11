import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany } from "typeorm";
import type { Relation } from "typeorm";
import { AsignacionAnden } from "./AsignacionAnden.js";
import { Terminal } from "./Terminal.js";

@Entity("Anden")
export class Anden {
    @PrimaryGeneratedColumn()
    id_anden!: number;

    @Column({ type: "int" })
    numero_anden!: number;

    @Column({ type: "varchar", length: 20 })
    tipo_operacion!: string;

    @Column({ type: "int" })
    cupo!: number;

    @Column({ type: "int" })
    id_terminal!: number;

    @ManyToOne(() => Terminal, (terminal) => terminal.andenes)
    @JoinColumn({ name: "id_terminal" })
    terminal!: Relation<Terminal>;

    @OneToMany(() => AsignacionAnden, (asignacionAnden) => asignacionAnden.anden)
    asignaciones!: AsignacionAnden[];
}