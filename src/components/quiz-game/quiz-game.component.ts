import { Component, OnInit } from '@angular/core';
import { ServiceService } from '../../service/service.service';
import { results } from '../../service/service.service';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-quiz-game',
  imports: [NgFor, NgIf],
  templateUrl: './quiz-game.component.html',
  styleUrl: './quiz-game.component.css',
})
export class QuizGameComponent implements OnInit {
  game: results[] = [];
  uniqueCategories: string[] = [];
  questionsList: results[] = [];
  question?: results;
  showCategories = true;
  answersList: any;
  correctAnswer: string | null = null;
  isCorrect: boolean | null = null;
  score: number = 0;
  totalGames: number = 0;
  scorePercent: number | null = null;
  currentCategory: string | null = null;

  constructor(private service: ServiceService) {}

  ngOnInit(): void {
    // get api
    this.service.getApi().subscribe((value) => {
      this.game = value.results;

      // take categories from api
      const categories = this.game.map((cat) => {
        return cat.category;
      });

      // use set for filtering multiple categories
      this.uniqueCategories = Array.from(new Set(categories));
    });
  }

  getQuestion(el: string) {
    // click the category
    this.questionsList = this.game.filter((item) => {
      return item.category === el;
    });

    //taking a random question from the category
    if (this.questionsList.length > 0) {
      this.question =
        this.questionsList[
          Math.floor(Math.random() * this.questionsList.length)
        ];

      // show the answers
      setTimeout(() => {
        this.showCategories = false;
      }, 1000);

      // randomise the correct answer
      this.answersList = [
        this.question.correct_answer,
        ...this.question.incorrect_answers,
      ].sort(() => Math.random() - 0.5);
    }
    this.totalGames++;
  }

  chooseAnswer(select: string) {
    if (select === this.question?.correct_answer) {
      this.score++;
      this.correctAnswer = select;
      this.isCorrect = true;
    } else {
      this.correctAnswer = select;
      this.isCorrect = false;
    }

    if (this.totalGames > 0) {
      const percent = (this.score / this.totalGames) * 100;
      this.scorePercent = percent;
    }

    setTimeout(() => {
      this.showCategories = true;
      this.isCorrect = null;
      this.correctAnswer = null;
    }, 1000);
  }
}
