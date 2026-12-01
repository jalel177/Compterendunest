import { IsOptional, IsString } from 'class-validator';
export class CreateCourDto {
  @IsString() titre: string;
  @IsOptional() @IsString() description?: string;
}