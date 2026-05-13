import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  protected readonly title = signal('Online Examination System');

  examStats = {
    totalStudents: 1250,
    activeExams: 12,
    completedTests: 845,
    suspiciousActivities: 3
  };

  upcomingExams = [
    {
      name: 'Angular Developer Test',
      date: '12 May 2026',
      duration: '90 Minutes'
    },
    {
      name: '.NET Core Assessment',
      date: '14 May 2026',
      duration: '120 Minutes'
    },
    {
      name: 'SQL Database Quiz',
      date: '16 May 2026',
      duration: '60 Minutes'
    }
  ];
}