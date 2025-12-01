import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getQuiz(selection: string): string {
    return 'Hello World!' + selection;
  }

  getIcon(selection: string): string {
    return 'Hello World!' + selection;
  }
}
