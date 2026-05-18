import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-resources',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './resources.component.html',
  styleUrl: './resources.component.css'
})
export class ResourcesComponent {
  resourceForm: FormGroup;
  isSubmitted = signal(false);

  resources = [
    {
      id: '1',
      titleEn: 'Toxin-Free Kitchen Checklist',
      titleMr: 'विषमुक्त किचन चेकलिस्ट',
      descEn: 'Identify and replace the 12 most common endocrine disruptors in your cookware and pantry. Includes a safe-swap shopping list.',
      descMr: 'तुमच्या स्वयंपाकाच्या भांड्यातील आणि पेंट्रीतील १२ सर्वात सामान्य एंडोक्राइन व्यत्यय आणणारे घटक ओळखा आणि बदला. सुरक्षित-स्वॅप खरेदी सूची समाविष्ट आहे.',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200',
      tags: ['15-Page PDF', 'Eco-Protocol']
    },
    {
      id: '2',
      titleEn: '7-Day Belly Fat Diet Plan',
      titleMr: '७ दिवसांचा बेली फॅट डाएट प्लॅन',
      descEn: 'Target metabolic health with our science-backed meal plan. Includes 21 easy recipes designed to balance hormones and reduce bloat.',
      descMr: 'आमच्या विज्ञान-आधारित जेवण योजनेसह चयापचय आरोग्यावर लक्ष केंद्रित करा. हार्मोन्स संतुलित करण्यासाठी आणि फुगीरपणा कमी करण्यासाठी डिझाइन केलेल्या २१ सोप्या रेसिपींचा समावेश आहे.',
      image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1200',
      tags: ['Meal Plans', 'Marathi Support']
    }
  ];

  quickTips = [
    { titleEn: 'Morning Rituals', titleMr: 'सकाळचे विधी', descEn: '5-minute habits for vitality.', descMr: 'चैतन्यासाठी ५ मिनिटांच्या सवयी.', icon: 'water_drop' },
    { titleEn: 'Stress Relief', titleMr: 'तणावमुक्ती', descEn: 'Traditional breathing guides.', descMr: 'पारंपारिक श्वसन मार्गदर्शक.', icon: 'self_improvement' },
    { titleEn: 'Herb Index', titleMr: 'औषधी वनस्पती इंडेक्स', descEn: 'The science of spice healing.', descMr: 'मसाल्यांच्या उपचारांचे विज्ञान.', icon: 'nutrition' }
  ];

  constructor(private fb: FormBuilder, public langService: LanguageService) {
    this.resourceForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]]
    });
  }

  onSubmit() {
    if (this.resourceForm.valid) {
      console.log('Form Submitted', this.resourceForm.value);
      this.isSubmitted.set(true);
      // Simulate download link or PDF opening
      setTimeout(() => {
        alert(this.langService.language() === 'en' ? 'Download link sent to your WhatsApp!' : 'डाउनलोड लिंक तुमच्या व्हॉट्सॲपवर पाठवली आहे!');
      }, 500);
    }
  }
}
