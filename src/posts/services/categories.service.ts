import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateCategoryDto } from './../dto/create-category.dto';
import { UpdateCategoryDto } from './../dto/update-category.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './../entities/category.entity';
import { Post } from '../entities/post.entity';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private categoriesRepository: Repository<Category>,
    @InjectRepository(Post)
    private postsRepository: Repository<Post>,
  ) {}

  async findAll() {
    const categories = await this.categoriesRepository.find();
    return categories;
  }

  async findOne(id: number) {
    const category = await this.categoriesRepository.findOne({
      where: { id },
    });
    if (!category) {
      throw new NotFoundException(`Categoría con ID ${id} no encontrada`);
    }
    return category;
  }

  async create(body: CreateCategoryDto) {
    try {
      const newCategory = this.categoriesRepository.create(body);
      return await this.categoriesRepository.save(newCategory);
    } catch {
      throw new BadRequestException(`Error al crear la categoría`);
    }
  }

  async update(id: number, changes: UpdateCategoryDto) {
    try {
      const category = await this.findOne(id);
      const updatedCategory = this.categoriesRepository.merge(category, changes);
      const savedCategory = await this.categoriesRepository.save(updatedCategory);
      return savedCategory;
    } catch {
      throw new BadRequestException(`Error al actualizar la categoría con ID ${id}`);
    }
  }

  async remove(id: number) {
    try {
      const category = await this.findOne(id);
      await this.categoriesRepository.remove(category);
      return {
        message: `Categoría con ID ${id} eliminada`,
      };
    } catch {
      throw new BadRequestException(`Error al eliminar la categoría con ID ${id}`);
    }
  }
}
