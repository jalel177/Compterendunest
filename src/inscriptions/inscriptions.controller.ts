import { Controller, Get, Post, Body, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { InscriptionsService } from './inscriptions.service.js';
import { CreateInscriptionDto } from './dto/create-inscription.dto.js';

@Controller('inscriptions')
export class InscriptionsController {
  constructor(private readonly inscriptionsService: InscriptionsService) {}

  @Post()
  create(@Body() dto: CreateInscriptionDto) {
    return this.inscriptionsService.create(dto);
  }

  @Get()
  findAll() {
    return this.inscriptionsService.findAll();
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.inscriptionsService.remove(id);
  }
}