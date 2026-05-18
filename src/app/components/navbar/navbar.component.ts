import { Component, signal, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  isMobileMenuOpen = signal(false);
  isScrolled = signal(false);

  navLinks = [
    { path: '/home', en: 'Home', mr: 'मुख्य पृष्ठ', icon: 'home' },
    { path: '/health-tips', en: 'Health Tips', mr: 'आरोग्य टिप्स', icon: 'spa' },
    { path: '/resources', en: 'Resources', mr: 'संसाधने', icon: 'book_2' },
    { path: '/suvarana-sathva', en: 'Suvarana Sathva', mr: 'सुवर्ण सत्त्व', icon: 'verified' },
    { path: '/ask-shweta', en: 'Ask Shweta', mr: 'श्वेताला विचारा', icon: 'live_help' }
  ];

  constructor(public langService: LanguageService, private router: Router) {}

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled.set(window.scrollY > 50);
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen.set(!this.isMobileMenuOpen());
  }
}
