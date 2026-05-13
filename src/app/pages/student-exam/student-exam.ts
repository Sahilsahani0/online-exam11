import { Component, inject, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-student-exam',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './student-exam.html',
  styleUrl: './student-exam.css'
})
export class StudentExamComponent
implements OnInit {

  private api = inject(ApiService);

  questions:any[] = [];

  ngOnInit(): void {

    this.loadQuestions();

  }

  loadQuestions() {

    this.api.getQuestions()
    .subscribe({

      next:(res:any)=>{

        console.log(res);

        this.questions = res;

      },

      error:(err)=>{

        console.log(err);

      }

    });

  }

}