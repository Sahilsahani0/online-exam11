import { Component, inject, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {

  private api = inject(ApiService);

  exams:any[] = [];

  ngOnInit(): void {

    this.api.getExams().subscribe({

      next:(res:any)=>{

        this.exams = res;

      }

    });

  }

}