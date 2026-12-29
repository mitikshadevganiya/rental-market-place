
import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {

  mobileMenuOpen = false;

  constructor(private router: Router) {}

  // Search products from anywhere on the website
  searchProducts(searchText: string) {

    const search = searchText.trim();

    if (search) {
      this.router.navigate(['/discover'], {
        queryParams: { q: search }
      });

      this.mobileMenuOpen = false;
    }
  }

  // Open login with the selected role
  loginAs(role: string) {

    this.router.navigate(['/login'], {
      queryParams: { role: role }
    });
  }

  // Mobile menu
  toggleMenu() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  closeMenu() {
    this.mobileMenuOpen = false;
  }
}
