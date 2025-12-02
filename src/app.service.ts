import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getQuiz(selection: string) {
    return `Hello World! ${selection} `;
  }
}
