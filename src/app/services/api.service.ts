import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private http = inject(HttpClient);

  baseUrl = 'http://localhost:5154/api';

  // LOGIN
  login(data:any) {

    return this.http.post(
      `${this.baseUrl}/auth/login`,
      data
    );

  }

  // GET QUESTIONS
  getQuestions() {

    const token =
      localStorage.getItem('token');

    return this.http.get(
      `${this.baseUrl}/exam/questions`,
      {
        headers: {
          Authorization:
            `Bearer ${token}`
        }
      }
    );

  }

  // GET EXAMS
  getExams() {

    return this.getQuestions();

  }

}