import { Injectable } from '@nestjs/common';
import quizzes from '../public/data.json';

interface Quiz {
  title: string;
  icon: string;
  questions: Question[];
}

interface Question {
  question: string;
  options: string[];
  answer: string;
}

@Injectable()
export class AppService {
  getQuizzes(): string[] {
    return ['JavaScript', 'HTML', 'CSS', 'Accessibility'];
  }
  getQuiz(selection: string): string | Quiz {
    try {
      const quizzes_find: Quiz | null =
        quizzes.quizzes.find((e) => e.title === selection) || null;
      console.log(quizzes_find);

      if (!quizzes_find) {
        console.log(quizzes_find);
        return 'Quiz not found.';
      }

      return quizzes_find;
    } catch (error) {
      console.log(error);
      return `Quiz with title "${selection}" have error.`;
    }
  }
}
