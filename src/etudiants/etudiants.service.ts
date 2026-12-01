import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Etudiant } from "./entities/etudiant.entity.js";
import { CreateEtudiantDto } from "./dto/create-etudiant.dto.js";
import { Repository } from "typeorm";
import { UpdateEtudiantDto } from "./dto/update-etudiant.dto.js";

@Injectable()
export class EtudiantsService {
  constructor(@InjectRepository(Etudiant) private repo: Repository<Etudiant>) {}

  create(dto: CreateEtudiantDto) { return this.repo.save(this.repo.create(dto)); }
  findAll() { return this.repo.find(); }

  async findOne(id: number) {
    const e = await this.repo.findOneBy({ id });
    if (!e) throw new NotFoundException(`Etudiant ${id} not found`);
    return e;
  }
  async update(id: number, dto: UpdateEtudiantDto) {
    return this.repo.save(Object.assign(await this.findOne(id), dto));
  }
  async remove(id: number) { await this.repo.remove(await this.findOne(id)); }

  async findCours(id: number) {
    const e = await this.repo.findOne({
      where: { id }, relations: { inscriptions: { cours: true } },
    });
    if (!e) throw new NotFoundException(`Etudiant ${id} not found`);
    return e.inscriptions.map((i: { date: any; cours: any; }) => ({ date: i.date, cours: i.cours }));
  }
}