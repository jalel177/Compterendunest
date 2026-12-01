import { PartialType } from '@nestjs/swagger';
import { CreateCourDto } from './create-cour.dto.js';

export class UpdateCourDto extends PartialType(CreateCourDto) {}
