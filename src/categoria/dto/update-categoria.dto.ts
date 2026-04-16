import { IsNotEmpty } from 'class-validator';

export class UpdateCategoriaDto {

  @IsNotEmpty()
  id!: number;

  @IsNotEmpty()
  nome!: string;

  @IsNotEmpty()
  descricao!: string;
}