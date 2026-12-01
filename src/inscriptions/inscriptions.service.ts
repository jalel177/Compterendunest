import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { CoursEtudiant } from "./entities/inscription.entity.js";
import { Etudiant } from "../etudiants/entities/etudiant.entity.js";
import { Cours } from "../cours/entities/cour.entity.js";
import { Repository } from "typeorm";
import { CreateInscriptionDto } from "./dto/create-inscription.dto.js";

@Injectable()
export class InscriptionsService {
  constructor(
    @InjectRepository(CoursEtudiant) private repo: Repository<CoursEtudiant>,
    @InjectRepository(Etudiant) private etudiants: Repository<Etudiant>,
    @InjectRepository(Cours) private cours: Repository<Cours>,
  ) {}

  async create({ etudiantId, coursId }: CreateInscriptionDto) {
    if (!(await this.etudiants.findOneBy({ id: etudiantId })))
      throw new NotFoundException(`Etudiant ${etudiantId} not found`);
    if (!(await this.cours.findOneBy({ id: coursId })))
      throw new NotFoundException(`Cours ${coursId} not found`);
    if (await this.repo.findOneBy({ etudiantId, coursId }))
      throw new ConflictException('Already enrolled');
    return this.repo.save(this.repo.create({ etudiantId, coursId }));
  }

  findAll() { return this.repo.find({ relations: { etudiant: true, cours: true } }); }

  async remove(id: number) {
    const i = await this.repo.findOneBy({ id });
    if (!i) throw new NotFoundException(`Inscription ${id} not found`);
    await this.repo.remove(i);
  }
}