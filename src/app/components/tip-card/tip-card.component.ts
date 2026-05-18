import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-tip-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './tip-card.component.html',
  styleUrl: './tip-card.component.css'
})
export class TipCardComponent {
  @Input({ required: true }) id!: string | number;
  @Input({ required: true }) title!: string;
  @Input({ required: true }) imageUrl!: string;
  @Input({ required: true }) category!: string;
  @Input() readTime: string = '5 min';
}
