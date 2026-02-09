import { Component, inject, signal } from '@angular/core';
import { LoginData } from '../../modal';
import { FormsModule } from '@angular/forms';
import { Common } from '../../services/common';
import { routes } from '../../app.routes';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private authService = inject(Common);
  private router = inject(Router);
  private toaster = inject(ToastrService);


//   username: emilys
// password: emilyspass


  constructor() {
  }

  loginData: LoginData = {
    email: "",
    password: ""
  }
  isSubmitting: boolean = false;
  errorMsg = signal<string>("");


  onSubmitLoginForm(loginForm: any) {
    if (loginForm.invalid) {
      return;
    }
    this.isSubmitting = true;


    this.authService.logIn(this.loginData).subscribe({
      next: () => {
        this.router.navigate(['/home']);
      },
      error: (err) => {
        this.errorMsg.set(err.error.message);
        this.isSubmitting = false;
        this.toaster.error(this.errorMsg());
      }
    })
  }
}
