import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Searchitem } from './searchitem/searchitem';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Searchitem],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('queryparamsebi');
}
