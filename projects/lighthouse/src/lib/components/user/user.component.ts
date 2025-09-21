import { Component, Input, OnInit } from '@angular/core';
import { UserInfo } from '../../lighthouse.component';

@Component({
    selector: 'lib-user',
    templateUrl: './user.component.html',
    styleUrls: ['./user.component.css'],
    standalone: false
})
export class UserComponent implements OnInit {
  @Input()user: UserInfo | undefined;

  constructor() { }

  ngOnInit(): void {
  }

}
