import { Component, inject, signal } from '@angular/core';
// import { Login } from "./pages/login/login";
import { RouterOutlet } from '@angular/router';
import { Navbar } from './layout/navbar/navbar';
import { Common } from './services/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
  
export class App {

  public auth = inject(Common);

  
}
