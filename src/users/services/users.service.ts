import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto, UpdateUserDto } from '../dto/user.dto';
import { UpdateProfileDto } from '../dto/profile.dto';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../entitites/user.entity';
import { Profile } from '../entitites/profile.entity';
import { Post } from '../../posts/entities/post.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(Profile)
    private profilesRepository: Repository<Profile>,
    @InjectRepository(Post)
    private postsRepository: Repository<Post>,
  ) {}

  async findAll() {
    const users = await this.usersRepository.find({ relations: ['profile'] });
    const profiles = await this.profilesRepository.find();
    return { users, profiles };
  }

  async getUserById(id: number) {
    const user = await this.findOne(id);
    if (user.id === 1) {
      // Si el ID del usuario es '1', lanzar una excepción 403
      throw new ForbiddenException(`Acceso no autorizado para el usuario con ID ${id}`);
    }
    return user;
  }

  // Método para obtener el perfil de un usuario por el ID de user (no esta en uso)
  async getProfileByUserId(id: number) {
    const user = await this.findOne(id);
    return user.profile;
  }

  // Método para obtener el perfil de un usuario por su ID de perfil (en uso)
  async getUserProfile(id: number) {
    const profile = await this.findProfile(id);
    return profile;
  }

  // Método para obtener los posts de un usuario por su ID de usuario (Primer intento)
  async getUserPosts(id: number) {
    const posts = await this.findUserPosts(id);
    return posts;
  }

  // Método para obtener los posts de un usuario por su ID de usuario (en uso)
  async getPostsByUserId(id: number) {
    const user = await this.usersRepository.findOne({
      where: { id },
      relations: ['posts'],
    });
    if (!user) {
      throw new NotFoundException(`Usuario con ID ${id} no encontrado`);
    }
    return user.posts;
  }

  async create(body: CreateUserDto) {
    try {
      const newUser = this.usersRepository.create(body); // Crear una nueva instancia de User con los datos del DTO
      const savedUser = await this.usersRepository.save(newUser);
      return this.findOne(savedUser.id); // Devolver el usuario creado
    } catch {
      throw new BadRequestException(`Error al crear el usuario`);
    }
  }

  async update(id: number, changes: UpdateUserDto) {
    try {
      const user = await this.findOne(id);
      const updatedUser = this.usersRepository.merge(user, changes);
      const savedUser = await this.usersRepository.save(updatedUser); // Guardar y devolver el usuario actualizado
      return savedUser;
    } catch {
      throw new BadRequestException(`Error al actualizar el usuario`);
    }
  }

  async updateProfile(id: number, changes: UpdateProfileDto) {
    const profile = await this.findProfile(id);
    const updatedProfile = this.profilesRepository.merge(profile, changes);
    return this.profilesRepository.save(updatedProfile); // Guardar y devolver el perfil actualizado
  }

  async delete(id: number) {
    try {
      const userWithProfile = await this.findOne(id);
      await this.usersRepository.remove(userWithProfile);
      await this.profilesRepository.remove(userWithProfile.profile);
      return {
        message: `Usuario y perfil con ID ${id} eliminado`,
      };
    } catch {
      throw new BadRequestException(`Error al eliminar el usuario con ID ${id}`);
    }
  }

  private async findOne(id: number) {
    const user = await this.usersRepository.findOne({
      where: { id },
      relations: ['profile'],
    });
    if (!user) {
      // Si no se encuentra el usuario, lanzar una excepción 404
      throw new NotFoundException(`Usuario con ID ${id} no encontrado`);
    }
    return user;
  }

  private async findProfile(id: number) {
    const profile = await this.profilesRepository.findOneBy({ id });
    if (!profile) {
      // Si no se encuentra el perfil, lanzar una excepción 404
      throw new NotFoundException(`Perfil con ID ${id} no encontrado`);
    }
    return profile;
  }

  private async findUserPosts(id: number) {
    const posts = await this.postsRepository.findBy({ user: { id } }); // Buscar los posts relacionados con el usuario por su ID
    return posts; // Devolver los posts encontrados relacionados con el usuario
  }

  async getUserByEmail(email: string) {
    const user = await this.usersRepository.findOne({
      where: { email },
    });
    return user;
  }
}
