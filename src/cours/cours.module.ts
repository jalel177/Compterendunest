import { Module } from '@nestjs/common';
import { CoursService } from './cours.service.js';
import { CoursController } from './cours.controller.js';

@Module({
  controllers: [CoursController],
  providers: [CoursService],
})
export class CoursModule {}
