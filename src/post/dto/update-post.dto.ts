import { ApiProperty } from '@nestjs/swagger'
import { IsString, IsOptional, Length } from 'class-validator'

export class UpdatePostDto {
  @ApiProperty()
  @IsString()
  @IsOptional()
  @Length(3, 100, { message: 'Title must be 3-100 characters' })
  title?: string

  @ApiProperty()
  @IsString()
  @IsOptional()
  @Length(5, 500, { message: 'Description must be 5-500 characters' })
  description?: string
}

//The ? means the fields are optional for updates.