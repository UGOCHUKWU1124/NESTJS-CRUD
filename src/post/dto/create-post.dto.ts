import { ApiProperty } from '@nestjs/swagger'
import { IsString, IsNotEmpty, Length } from 'class-validator'

export class CreatePostDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty({ message: 'Title is required' })
  @Length(3, 100, { message: 'Title must be 3-100 characters' })
  title: string

  @ApiProperty()
  @IsString()
  @IsNotEmpty({ message: 'Description is required' })
  @Length(5, 500, { message: 'Description must be 5-500 characters' })
  description: string
}