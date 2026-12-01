import { IsEmail, IsString } from 'class-validator';
export class CreateEtudiantDto {
  @IsString() nom: string;
  @IsString() prenom: string;
  @IsEmail() email: string;
}