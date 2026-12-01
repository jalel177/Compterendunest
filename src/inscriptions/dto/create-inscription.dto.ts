import { IsInt } from 'class-validator';
export class CreateInscriptionDto {
  @IsInt() etudiantId: number;
  @IsInt() coursId: number;
}