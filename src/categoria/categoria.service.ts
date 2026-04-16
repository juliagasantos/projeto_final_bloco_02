import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Categoria } from './entities/categoria.entity';
import { Repository } from 'typeorm';
import { Like } from 'typeorm';

@Injectable()
export class CategoriaService {

  constructor(
    @InjectRepository(Categoria)
    private repository: Repository<Categoria>,
  ) {}

  async findAll(): Promise<Categoria[]> {
    return this.repository.find();
  }

  async findById(id: number): Promise<Categoria> {
    const categoria = await this.repository.findOneBy({ id });

    if (!categoria)
      throw new NotFoundException('Categoria não encontrada');

    return categoria;
  }

  async create(categoria: Categoria): Promise<Categoria> {
    return this.repository.save(categoria);
  }

  async update(categoria: Categoria): Promise<Categoria> {

    await this.findById(categoria.id);

    return this.repository.save(categoria);
  }

  async delete(id: number): Promise<void> {

    await this.findById(id);

    await this.repository.delete(id);
  }

  async findByNome(nome: string): Promise<Categoria[]> {
  return this.repository.find({
    where: {
      nome: Like(`%${nome}%`)
    }
  });
}
}