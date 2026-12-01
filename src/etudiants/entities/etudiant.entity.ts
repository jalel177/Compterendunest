
import * as typeorm from 'typeorm';
import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';

import { CoursEtudiant } from '../../inscriptions/entities/inscription.entity.js';

@typeorm.Entity()
export class Etudiant {
  @typeorm.PrimaryGeneratedColumn()
  id: number;

  @typeorm.Column()
  nom: string;

  @typeorm.Column()
  prenom: string;

  @typeorm.Column({ unique: true })
  email: string;

  @typeorm.OneToMany(() => CoursEtudiant, (ce) => ce.etudiant)
  inscriptions: typeorm.Relation<CoursEtudiant[]>;
}
