import { Routes } from '@angular/router';
import { EntranceComponent } from '../components/entrance/entrance.component';
import { QuizGameComponent } from '../components/quiz-game/quiz-game.component';

export const routes: Routes = [
  {
    path: '',
    component: EntranceComponent,
  },
  {
    path: 'quiz-game',
    component: QuizGameComponent,
  },
];
