import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-ask-shweta',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './ask-shweta.component.html',
  styleUrl: './ask-shweta.component.css'
})
export class AskShwetaComponent {
  queryForm: FormGroup;
  isSubmitted = signal(false);
  selectedTopic = signal('Ayurveda');

  recentAnswers = [
    { 
      title: 'Morning Rituals for Digestion', 
      meta: 'Video Answered • 2 days ago', 
      type: 'spa', 
      icon: 'spa' 
    },
    { 
      title: 'Iron Deficiency vs. Vata Imbalance', 
      meta: 'Article Link • 1 week ago', 
      type: 'science', 
      icon: 'science' 
    },
    { 
      title: 'The Truth About Seed Oils', 
      meta: 'Video Answered • 3 days ago', 
      type: 'science', 
      icon: 'science' 
    },
    { 
      title: 'Natural Stress Management Techniques', 
      meta: 'Live Session • 5 days ago', 
      type: 'spa', 
      icon: 'self_improvement' 
    }
  ];

  constructor(private fb: FormBuilder, public langService: LanguageService) {
    this.queryForm = this.fb.group({
      query: ['', [Validators.required, Validators.minLength(10)]],
      name: [''],
      category: ['Ayurveda']
    });
  }

  onSubmit() {
    if (this.queryForm.valid) {
      console.log('Query Submitted', { ...this.queryForm.value, topic: this.selectedTopic() });
      this.isSubmitted.set(true);
    }
  }
}
