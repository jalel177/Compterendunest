
import * as typeorm from 'typeorm';

import { Etudiant } from '../../etudiants/entities/etudiant.entity.js';
import { Cours } from '../../cours/entities/cour.entity.js';

@typeorm.Entity('cours_etudiant')
@typeorm.Unique(['etudiantId', 'coursId'])
export class CoursEtudiant {

  @typeorm.PrimaryGeneratedColumn()
  id: number;

  @typeorm.Column({ name: 'etudiant_id' })
  etudiantId: number;

  @typeorm.Column({ name: 'cours_id' })
  coursId: number;

  @typeorm.CreateDateColumn()
  date: Date;

  @typeorm.ManyToOne(() => Etudiant, e => e.inscriptions, {
    onDelete: 'CASCADE'
  })
  @typeorm.JoinColumn({ name: 'etudiant_id' })
  etudiant: typeorm.Relation<Etudiant>;

  @typeorm.ManyToOne(() => Cours, c => c.inscriptions, {
    onDelete: 'CASCADE'
  })
  @typeorm.JoinColumn({ name: 'cours_id' })
  cours: typeorm.Relation<Cours>;
}
