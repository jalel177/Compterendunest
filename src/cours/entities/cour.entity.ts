import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { CoursEtudiant } from '../../inscriptions/entities/inscription.entity.js';

@Entity()
export class Cours {
  @PrimaryGeneratedColumn() id: number;
  @Column() titre: string;
  @Column({ nullable: true }) description: string;

  @OneToMany(() => CoursEtudiant, (ce) => ce.cours)
  inscriptions: CoursEtudiant[];
}