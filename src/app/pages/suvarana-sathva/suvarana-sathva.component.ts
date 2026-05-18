import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-suvarana-sathva',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './suvarana-sathva.component.html',
  styleUrl: './suvarana-sathva.component.css'
})
export class SuvaranaSathvaComponent {
  waitlistForm: FormGroup;
  isSubmitted = signal(false);

  benefits = [
    { en: 'Cellular Repair', mr: 'पेशींची दुरुस्ती' },
    { en: 'Stress Adaptation', mr: 'तणाव अनुकूलन' },
    { en: 'Luminous Radiance', mr: 'चमकदार तेज' },
    { en: 'Cognitive Clarity', mr: 'संज्ञानात्मक स्पष्टता' }
  ];

  constructor(private fb: FormBuilder, public langService: LanguageService) {
    this.waitlistForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  onSubmit() {
    if (this.waitlistForm.valid) {
      console.log('Waitlist Joined', this.waitlistForm.value);
      this.isSubmitted.set(true);
    }
  }
}
