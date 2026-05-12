import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BehaviorSubject, Observable, combineLatest } from 'rxjs';
import { map } from 'rxjs/operators';



@Component({
  selector: 'app-searchitem',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './searchitem.html',
  styleUrl: './searchitem.scss',
})
export class Searchitem implements OnInit {
  Username$: Observable<string[]>;

  private searchQuery$ = new BehaviorSubject<string>('');

  private allUsername$ = new BehaviorSubject<string[]>([
    'giorgi-123',
    'mariami_dev',
    'nino_angular',
    'davit_rxjs',
    'tamara_web',
    'luka_frontend',
    'ana_typescript'

  ]);

  constructor() {
    this.Username$ = combineLatest([
      this.allUsername$,
      this.searchQuery$,

    ]).pipe(
      map(([usernames, query]) =>
        usernames.filter((name) =>
          name.toLowerCase().includes(query.toLowerCase())))
    );
  }

  ngOnInit() : void {}

  findtxt(event: Event): void {
    const input = event?.target as HTMLInputElement;
    this.searchQuery$.next(input.value);
  }

}
