import { Controller, Get } from '@nestjs/common';
import { Public } from 'src/auth/public.decorator';

@Controller()
export class AppController {
  @Public()
  @Get()
  getRoot(): string {
    return 'Welcome to the NestJS API!';
  }
}
