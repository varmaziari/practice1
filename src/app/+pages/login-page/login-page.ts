import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-page',
  imports: [FormsModule],
  templateUrl: './login-page.html',
  styleUrl: './login-page.css',
})
export class LoginPage {
  username:string='';
  password:string='';
  remember:boolean=false;
  message:string='';
  router=inject(Router);
  check(){
    if (this.username=='admin' && this.password=='admin') {
      this.router.navigateByUrl('/private');
    } 
    else {
      this.message='نام کاربری یا رمزعبور اشتباه است';
    }
  }
}
