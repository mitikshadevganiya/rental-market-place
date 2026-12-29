
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.css'
})
export class Hero {

  constructor(private router: Router) {}

  searchRentals(searchText: string, selectedCity: string) {

    const search = searchText.trim();

    this.router.navigate(['/discover'], {
      queryParams: {
        q: search || null,
        city: selectedCity || null
      }
    });

  }

}
