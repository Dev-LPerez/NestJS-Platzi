import { Controller, Get, Param, Post, Body, Delete, Put, ParseIntPipe } from '@nestjs/common';
import { CreateUserDto, UpdateUserDto } from '../dto/user.dto';
import { UpdateProfileDto } from '../dto/profile.dto';
import { UsersService } from '../services/users.service';

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get() // Endpoint: GET /users
  getUsers() {
    return this.usersService.findAll(); // Devolver la lista de usuarios utilizando el servicio
  }

  @Get(':id') // Endpoint: GET /users/:id
  findUser(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.getUserById(id); // Devolver el usuario encontrado utilizando el servicio
  }

  @Get(':id/profile') // Endpoint: GET /users/:id/profile
  getUserProfile(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.getUserProfile(id); // Devolver el perfil del usuario utilizando el servicio
  }

  @Get(':id/posts') // Endpoint: GET /users/:id/posts
  getUserPosts(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.getPostsByUserId(id); // Devolver los posts del usuario utilizando el servicio
  }

  @Post() // Endpoint: POST /users
  createUserIDRandom(@Body() body: CreateUserDto) {
    return this.usersService.create(body); // Crear un nuevo usuario utilizando el servicio
  }

  @Delete(':id') // Endpoint: DELETE /users/:id
  deleteUser(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.delete(id); // Eliminar el usuario utilizando el servicio
  }

  @Put(':id') // Endpoint: PUT /users/:id
  updateUser(@Param('id', ParseIntPipe) id: number, @Body() changes: UpdateUserDto) {
    return this.usersService.update(id, changes); // Actualizar el usuario utilizando el servicio
  }

  @Put(':id/profile') // Endpoint: PUT /users/:id/profile
  updateUserProfile(@Param('id', ParseIntPipe) id: number, @Body() changes: UpdateProfileDto) {
    return this.usersService.updateProfile(id, changes); // Actualizar el perfil del usuario utilizando el servicio
  }
}
