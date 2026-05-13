import {
  Component,
  ElementRef,
  ViewChild,
  AfterViewInit
} from '@angular/core';

@Component({
  selector: 'app-exam',
  imports: [],
  templateUrl: './exam.html',
  styleUrl: './exam.css'
})
export class Exam implements AfterViewInit {

  @ViewChild('video')
  video!: ElementRef;

  ngAfterViewInit(): void {

    // Webcam Access
    navigator.mediaDevices
    .getUserMedia({ video: true })
    .then(stream => {

      this.video.nativeElement.srcObject = stream;

    });

    // Detect Tab Switching
    document.addEventListener(
      'visibilitychange',
      () => {

        if(document.hidden) {

          console.log('Tab Switched');

          alert('Tab switching detected!');

        }

      });

  }

}