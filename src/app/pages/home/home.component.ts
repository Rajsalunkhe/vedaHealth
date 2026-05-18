import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../services/language.service';
import { AnimateNumberDirective } from '../../directives/animate-number.directive';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, AnimateNumberDirective],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  featuredVideoId = 'dQw4w9WgXcQ'; // Replace with an actual health video ID

  constructor(public langService: LanguageService) {}

  getText(enText: string, mrText: string) {
    return this.langService.language() === 'en' ? enText : mrText;
  }
}
