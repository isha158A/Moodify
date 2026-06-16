import { Component, ElementRef, HostListener, inject } from '@angular/core';
import { BG_IMG_URL, LOGO_URL } from '../../../main';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterModule } from "@angular/router";
import { FormsModule } from '@angular/forms';
import { Movie } from '../../types/movie';
import { Movieservices } from '../../services/movieservices';
import { Footer } from "../footer/footer";
import { Preference } from '../../services/preference';

@Component({
  selector: 'app-navbar',
  standalone:true,
  imports: [CommonModule, FormsModule, RouterLink,RouterModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  logoUrl = LOGO_URL;
  show = false;
user = JSON.parse(localStorage.getItem('user') || '{}');

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.show = window.scrollY > 100;
  }
  menuOpen = false;
mobileMenuOpen = false;

toggleMobileMenu() {
  this.mobileMenuOpen = !this.mobileMenuOpen;
}
toggleMenu() {
  this.menuOpen = !this.menuOpen;
}

closeMenu() {
  this.menuOpen = false;
}

signOut() {
  this.closeMenu();
  localStorage.clear();
  location.href = '/login';
}

constructor(
  private el: ElementRef,
  private router: Router,
  public movieService: Movieservices,
  public pref: Preference
) {}
   @HostListener('document:click', ['$event'])
  clickOutside(event: Event) {
    if (!this.el.nativeElement.contains(event.target)) {
      this.menuOpen = false;
    }
  }
searchTerm = '';


onSearch() {
  if (this.searchTerm.trim()) {
    this.router.navigate(['/search'], {
      queryParams: { q: this.searchTerm }
    });

    this.searchTerm = '';
  }
}
searchOpen = false;

toggleSearch() {
  this.searchOpen = !this.searchOpen;
}

openSidebar() {
  this.pref.openSidebar(); 
}


}
