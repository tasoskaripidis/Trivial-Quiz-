import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-entrance',
  imports: [],
  templateUrl: './entrance.component.html',
  styleUrl: './entrance.component.css',
})
export class EntranceComponent {
  constructor(private router: Router) {}

  entranceBtn() {
    setTimeout(() => {
      this.router.navigateByUrl('quiz-game');
    }, 500);
  }
}
