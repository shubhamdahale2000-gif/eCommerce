import { Component, inject, signal } from '@angular/core';
import { Common } from '../../services/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
  

export class Home {

  private auth = inject(Common);
  private router = inject(Router);

  title = signal("My-App");

  data = []
  

  ngOnInIt() {
    this.auth.getUsers().subscribe({
      next: (res: any) => {
        this.data = res;
        console.log(this.data)
      },
      error: (err) => {
        
      }
      })
  }

    logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

}
