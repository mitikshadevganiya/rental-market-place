import { Component } from '@angular/core';
import { Hero } from '../hero/hero';
import { Categories } from '../categories/categories';
import { TrendingRentals } from '../trending-rentals/trending-rentals';
import { HowItWorks } from '../how-it-works/how-it-works';

@Component({
  imports: [Hero,Categories,TrendingRentals,HowItWorks],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}