import { Controller, Get, Param } from '@nestjs/common';
import { AppService } from './app.service';

@Controller('quizzes')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('quiz/:selection')
  getQuiz(@Param('selection') selection: string): string {
    return this.appService.getQuiz(selection);
  }

  @Get('icon/:selection')
  getIcon(@Param('selection') selection: string): string {
    return this.appService.getIcon(selection);
  }
}
