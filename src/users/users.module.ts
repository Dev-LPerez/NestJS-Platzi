import { Module } from '@nestjs/common';
import { UsersController } from './controllers/users.controller';
import { UsersService } from './services/users.service';
import { User } from './entitites/user.entity';
import { Profile } from './entitites/profile.entity';
import { Post } from '../posts/entities/post.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([User, Profile, Post])], // Importar el módulo de TypeORM para la entidad User
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService], // Exportar el servicio para que pueda ser utilizado en otros módulos
})
export class UsersModule {}
