import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

interface incorrect_answers {
  incorrect_answers: string;
}

export interface results {
  category: string;
  question: string;
  correct_answer: string;
  incorrect_answers: [];
}

export interface ApiResponse {
  response_code: number;
  results: results[];
}

@Injectable({
  providedIn: 'root',
})
export class ServiceService {
  constructor(private http: HttpClient) {}

  url = 'https://opentdb.com/api.php?amount=10';

  getApi(): Observable<ApiResponse> {
    return this.http.get<ApiResponse>(this.url);
  }
}
