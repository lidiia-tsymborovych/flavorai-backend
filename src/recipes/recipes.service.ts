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

  async rateRecipe(id: number, rating: 1 | 2 | 3 | 4 | 5): Promise<Recipe> {
    const recipe = await this.prisma.recipe.findUnique({ where: { id } });
    if (!recipe) {
      throw new NotFoundException('Recipe not found');
    }

    return this.prisma.recipe.update({
      where: { id },
      data: { rating },
    });
  }

  async searchByTitle(userId: number, query: string): Promise<Recipe[]> {
    return this.prisma.recipe.findMany({
      where: {
        userId,
        title: { contains: query, mode: 'insensitive' },
      },
    });
  }
}
