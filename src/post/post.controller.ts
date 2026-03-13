import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Patch,
  Post,
  UseInterceptors,
} from '@nestjs/common';
import { PostService } from './post.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { ResponseDto } from 'src/common/dto/response.dto';
import { Post as PostModel } from '@prisma/client';
import { ApiTags } from '@nestjs/swagger';


@ApiTags('Na post be this ooo')
@Controller('posts')
export class PostController {
  constructor(private postService: PostService) {}

  @Post()
  async create(
    @Body() createPostDto: CreatePostDto,
  ): Promise<ResponseDto<PostModel>> {
    const post = await this.postService.create(createPostDto);
    return {
      status: 'success',
      message: 'Post created successfully',
      data: post,
    };
  }

  @Get()
  async findAll(): Promise<ResponseDto<PostModel[]>> {
    const posts = await this.postService.findAll();
    return {
      status: 'success',
      message: 'All posts retrieved successfully',
      data: posts,
    };
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<ResponseDto<PostModel>> {
    const post = await this.postService.findOne(id);
    if (!post) throw new NotFoundException(`Post with id ${id} not found`);
    return {
      status: 'success',
      message: 'Post retrieved successfully',
      data: post,
    };
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updatePostDto: UpdatePostDto,
  ): Promise<ResponseDto<PostModel>> {
    const post = await this.postService.update(id, updatePostDto);
    return {
      status: 'success',
      message: 'Post updated successfully',
      data: post,
    };
  }

  @Delete(':id')
  async delete(@Param('id') id: string): Promise<ResponseDto<PostModel>> {
    const post = await this.postService.delete(id);
    return {
      status: 'success',
      message: 'Post deleted successfully',
      data: post,
    };
  }
}

//POST /posts
//GET /posts
//GET /posts/:id
//PATCH /posts/:id
//DELETE /posts/:id

// | Decorator   | Purpose              |
// | ----------- | -------------------- |
// | @Controller | defines a controller |
// | @Get        | handles GET request  |
// | @Post       | handles POST request |
// | @Param      | gets URL parameter   |
// | @Body       | gets request body    |
// | @Injectable | marks a service      |
