import { Component, OnInit } from '@angular/core';
import { TokenInterceptorService } from 'src/app/HttpInterceptor';

@Component({
    selector: 'app-token-input',
    templateUrl: './token-input.component.html',
    styleUrls: ['./token-input.component.css'],
    standalone: false
})
export class TokenInputComponent implements OnInit {

  tokenInput: string = '';
  tokenIsSet: boolean = false;

  constructor() { }

  ngOnInit(): void {
    let savedToken = this.getToken();
    if(savedToken)
    {
      this.tokenInput = savedToken;
      this.setToken();
    }
    this.tokenInput = TokenInterceptorService.token;
    this.tokenIsSet = TokenInterceptorService.token.length > 0;
  }

  setToken(): void{
    if(this.tokenInput.startsWith('Bearer ')){
      this.tokenInput = this.tokenInput.substring(7, this.tokenInput.length);
    }
    this.saveToken(this.tokenInput)
    TokenInterceptorService.token = this.tokenInput;
    this.tokenIsSet = TokenInterceptorService.token.length > 0;
  }
  clearToken(): void {
    this.tokenInput = '';
    this.setToken();
  }

  saveToken(token:string){
    localStorage.setItem('token', token);
 }

  getToken(): string {
  let token = localStorage.getItem( 'token' );
  if( token != null) {
    return token;
    }
  return '';
  }
}
