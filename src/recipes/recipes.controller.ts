import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  Put,
  Delete,
  UseGuards,
  Req,
  Query,
} from '@nestjs/common';
import { RecipesService } from './recipes.service';
import { CreateRecipeDto } from './create-recipe.dto';
import { UpdateRecipeDto } from './update-recipe.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Request } from 'express';

interface JwtRequest extends Request {
  user: { sub: number; email: string };
}

@Controller('recipes')
@UseGuards(JwtAuthGuard)
export class RecipesController {
  constructor(private readonly recipesService: RecipesService) {}

  @Post()
  create(@Body() dto: CreateRecipeDto, @Req() req: JwtRequest) {
    const userId = req.user.sub;
    return this.recipesService.create(userId, dto);
  }

  @Post(':id/rate')
  rate(@Param('id') id: string, @Body('rating') rating: number) {
    return this.recipesService.rateRecipe(+id, rating as 1 | 2 | 3 | 4 | 5);
  }

  @Get()
  findAll(@Req() req: JwtRequest) {
    const userId = req.user.sub;
    return this.recipesService.findByUser(userId);
  }

  @Get('search')
  search(@Req() req: JwtRequest, @Query('q') query: string) {
    const userId = req.user.sub;
    return this.recipesService.searchByTitle(userId, query);
  }

  @Get('my')
  findMyRecipes(@Req() req: JwtRequest) {
    const userId = req.user.sub;
    return this.recipesService.findByUser(userId);
  }

  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateRecipeDto,
    @Req() req: JwtRequest,
  ) {
    const userId = req.user.sub;
    return this.recipesService.update(+id, userId, dto);
  }

  @Delete(':id')
  delete(@Param('id') id: string, @Req() req: JwtRequest) {
    const userId = req.user.sub;
    return this.recipesService.delete(+id, userId);
  }
}
