import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { LanguageService } from '../../services/language.service';
import { SafeYouTubePipe } from '../../pipes/safe-youtube.pipe';

@Component({
  selector: 'app-health-tips',
  standalone: true,
  imports: [CommonModule, SafeYouTubePipe],
  templateUrl: './health-tips.component.html',
  styleUrl: './health-tips.component.css'
})
export class HealthTipsComponent implements OnInit {
  selectedArticleId = signal<string | null>(null);
  selectedCategory = signal<string>('all');
  
  categories = ['विरुद्ध आहार', 'किचनमधील धोके', 'वजन कमी करणे', 'झोप/जीवनशैली'];

  articles = [
    { 
      id: '1', 
      category: 'विरुद्ध आहार', 
      titleEn: '5 Golden Rules for Healthy Life (Ayurveda)', 
      titleMr: 'आरोग्यदायी जीवनासाठी आयुर्वेदाचे ५ सुवर्ण नियम', 
      videoId: 'dQw4w9WgXcQ', 
      contentEn: 'Ayurveda is not just treatment, but the art of living. In today\'s fast-paced life, we often ignore our diet. According to Ayurveda, avoiding incompatible food combinations is the first step toward perfect health. Combining milk with sour fruits or fish is considered Viruddha Ahar...', 
      contentMr: 'आयुर्वेद केवळ उपचार नाही, तर जगण्याची कला आहे. आजच्या धावपळीच्या जीवनात आपण आपल्या आहाराकडे दुर्लक्ष करतो. आयुर्वेदानुसार, विरुद्ध आहार टाळणे हे उत्तम आरोग्याचे पहिले पाऊल आहे. दुधासोबत आंबट फळे किंवा मासे खाणे हा विरुद्ध आहार मानला जातो...' 
    },
    { 
      id: '2', 
      category: 'किचनमधील धोके', 
      titleEn: 'Dangers of Plastic in Your Kitchen', 
      titleMr: 'प्लॅस्टिक डब्यांमधील अन्नाचे धोके', 
      videoId: 'dQw4w9WgXcQ', 
      contentEn: 'Microplastics and chemical leaching are serious concerns when using plastic containers for hot food. Switch to stainless steel or glass for a safer kitchen environment.', 
      contentMr: 'गरम अन्नासाठी प्लास्टिकचे डबे वापरताना मायक्रोप्लास्टिक आणि रासायनिक गळती ही गंभीर चिंता आहे. सुरक्षित स्वयंपाकघर वातावरणासाठी स्टेनलेस स्टील किंवा काचेचा वापर करा.' 
    },
    { 
      id: '3', 
      category: 'वजन कमी करणे', 
      titleEn: 'Benefits of Warm Water in Mornings', 
      titleMr: 'सकाळी गरम पाणी पिण्याचे फायदे', 
      videoId: 'dQw4w9WgXcQ', 
      contentEn: 'Starting your day with a glass of warm water can jumpstart your metabolism and aid digestion. It helps in flushing out toxins (Ama) from the body.', 
      contentMr: 'दिवसाची सुरुवात एका ग्लास कोमट पाण्याने केल्याने तुमची चयापचय क्रिया गतिमान होऊ शकते आणि पचनास मदत होते. हे शरीरातील विषारी पदार्थ (आम) बाहेर टाकण्यास मदत करते.' 
    },
    { 
      id: '4', 
      category: 'झोप/जीवनशैली', 
      titleEn: 'Science of Deep Sleep & Mental Health', 
      titleMr: 'शांत झोप आणि मनाचे आरोग्य: एक विज्ञान', 
      videoId: 'dQw4w9WgXcQ', 
      contentEn: 'How deep sleep affects your mental clarity according to both Modern Neurology and Ayurveda. Quality sleep is essential for the regeneration of Ojas.', 
      contentMr: 'आधुनिक न्यूरोलॉजी आणि आयुर्वेद या दोन्हीनुसार खोल झोप तुमच्या मानसिक स्पष्टतेवर कसा परिणाम करते. ओजाच्या पुनरुत्पादनासाठी दर्जेदार झोप आवश्यक आहे.' 
    },
    { 
      id: '5', 
      category: 'वजन कमी करणे', 
      titleEn: 'Natural Detox Drinks for Monsoon', 
      titleMr: 'पावसाळ्यासाठी नैसर्गिक डिटॉक्स पेये', 
      videoId: 'dQw4w9WgXcQ', 
      contentEn: 'Keep your digestion strong during the rainy season with these Ayurvedic ginger and cumin based tonics.', 
      contentMr: 'या आयुर्वेदिक आले आणि जिरे आधारित टोनिक्ससह पावसाळ्यात तुमची पचनशक्ती मजबूत ठेवा.' 
    },
    { 
      id: '6', 
      category: 'किचनमधील धोके', 
      titleEn: 'Why You Should Stop Using Aluminum Foil', 
      titleMr: 'ॲल्युमिनियम फॉइल वापरणे का थांबवावे?', 
      videoId: 'dQw4w9WgXcQ', 
      contentEn: 'Leaching of aluminum into hot food can lead to neurological issues over time. Explore safer alternatives like parchment paper or cloth.', 
      contentMr: 'गरम अन्नामध्ये ॲल्युमिनियमच्या गळतीमुळे कालांतराने न्यूरोलॉजिकल समस्या उद्भवू शकतात. चर्मपत्र कागद किंवा कापडासारख्या सुरक्षित पर्यायांचा शोध घ्या.' 
    }
  ];

  constructor(
    private route: ActivatedRoute,
    public langService: LanguageService
  ) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) this.selectedArticleId.set(id);
    });
  }

  setCategory(category: string) {
    this.selectedCategory.set(category);
    this.selectedArticleId.set(null);
  }

  selectArticle(id: string) {
    this.selectedArticleId.set(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  showArticleList() {
    this.selectedArticleId.set(null);
  }

  filteredArticles = computed(() => {
    const category = this.selectedCategory();
    if (category === 'all') return this.articles;
    return this.articles.filter(a => a.category === category);
  });

  get currentArticle() {
    return this.articles.find(a => a.id === this.selectedArticleId());
  }

  getCategoryName(category: string): string {
    // Categories are already in Marathi in the array, translate to English if needed
    if (this.langService.language() === 'mr') return category;
    
    const translations: Record<string, string> = {
      'विरुद्ध आहार': 'Incompatible Diet',
      'किचनमधील धोके': 'Kitchen Hazards',
      'वजन कमी करणे': 'Weight Loss',
      'झोप/जीवनशैली': 'Sleep/Lifestyle'
    };
    
    return translations[category] || category;
  }
}
