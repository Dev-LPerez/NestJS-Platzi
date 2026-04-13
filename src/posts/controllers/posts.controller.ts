import { Controller, Get, Post, Body, Param, Delete, ParseIntPipe, Put, UseGuards, Req } from '@nestjs/common';
import type { Request } from 'express';
import { PostsService } from './../services/posts.service';
import { CreatePostDto } from './../dto/create-post.dto';
import { UpdatePostDto } from './../dto/update-post.dto';
import { AuthGuard } from '@nestjs/passport';
import { Payload } from 'src/auth/models/payload.model';
import { ApiOperation } from '@nestjs/swagger';

@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @UseGuards(AuthGuard('jwt')) // Proteger el endpoint con la estrategia JWT
  @Post()
  @ApiOperation({ summary: 'Create a new post' })
  create(@Body() createPostDto: CreatePostDto, @Req() req: Request) {
    const payload = req.user as Payload; // El usuario autenticado estará disponible en req.user
    const userId = payload.sub; // Obtener el ID del usuario desde el payload
    return this.postsService.create(createPostDto, userId); // Pasar el ID del usuario al servicio para asociar el post con el usuario
  }

  @Get()
  @ApiOperation({ summary: 'Find all posts' })
  findAll() {
    return this.postsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Find a post by ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.postsService.findOne(id);
  }

  @UseGuards(AuthGuard('jwt')) // Proteger el endpoint con la estrategia JWT
  @Put(':id')
  @ApiOperation({ summary: 'Update a post' })
  update(@Param('id', ParseIntPipe) id: number, @Body() updatePostDto: UpdatePostDto) {
    return this.postsService.update(id, updatePostDto);
  }

  @UseGuards(AuthGuard('jwt')) // Proteger el endpoint con la estrategia JWT
  @Delete(':id')
  @ApiOperation({ summary: 'Delete a post' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.postsService.remove(id);
  }
}
