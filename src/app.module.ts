import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PostModule } from './post/post.module';
import { HealthModule } from './health/health.module';

@Module({
  imports: [PostModule, HealthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
