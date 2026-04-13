import { IsArray, IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePostDto {
  @ApiProperty({ description: 'The title of the post', maxLength: 255 })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  title: string;

  @ApiProperty({ description: 'The content of the post' })
  @IsString()
  @IsOptional()
  content?: string;

  @ApiProperty({ description: 'The URL of the cover image', maxLength: 255 })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  coverImage?: string;

  @ApiProperty({ description: 'The summary of the post', maxLength: 255 })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  summary?: string;

  @ApiProperty({ description: 'The IDs of the categories' })
  @IsArray()
  @IsNumber({}, { each: true })
  @IsOptional()
  categoryIds?: number[];
}
