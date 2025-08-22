import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRecipeDto } from './create-recipe.dto';
import { UpdateRecipeDto } from './update-recipe.dto';
import { Recipe } from '@prisma/client';

@Injectable()
export class RecipesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: number, dto: CreateRecipeDto): Promise<Recipe> {
    return this.prisma.recipe.create({ data: { ...dto, userId } });
  }

  async findByUser(userId: number): Promise<Recipe[]> {
    return this.prisma.recipe.findMany({ where: { userId } });
  }

  async update(
    id: number,
    userId: number,
    dto: UpdateRecipeDto,
  ): Promise<Recipe> {
    const recipe = await this.prisma.recipe.findFirst({
      where: { id, userId },
    });
    if (!recipe) {
      throw new NotFoundException('Recipe not found');
    }
    return this.prisma.recipe.update({ where: { id }, data: dto });
  }

  async delete(id: number, userId: number): Promise<Recipe> {
    const recipe = await this.prisma.recipe.findFirst({
      where: { id, userId },
    });
    if (!recipe) {
      throw new NotFoundException('Recipe not found');
    }
    return this.prisma.recipe.delete({ where: { id } });
  }
}
