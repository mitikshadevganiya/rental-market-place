import { Component } from '@angular/core';
import { Hero } from '../hero/hero';
import { Categories } from '../categories/categories';
import { FeaturedProduct } from '../featured-product/featured-product';

@Component({
  imports: [Hero,Categories,FeaturedProduct],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
