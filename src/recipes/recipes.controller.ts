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

  @Get()
  findAll(@Req() req: JwtRequest) {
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
