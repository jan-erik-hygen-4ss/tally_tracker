import { Component, OnInit } from '@angular/core';
import { TokenInterceptorService } from 'src/app/HttpInterceptor';

@Component({
    selector: 'app-welcome',
    templateUrl: './welcome.component.html',
    styleUrls: ['./welcome.component.css'],
    standalone: false
})
export class WelcomeComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
