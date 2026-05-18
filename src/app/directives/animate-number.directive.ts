import { Directive, ElementRef, Input, AfterViewInit, OnDestroy } from '@angular/core';

@Directive({
  selector: '[appAnimateNumber]',
  standalone: true
})
export class AnimateNumberDirective implements AfterViewInit, OnDestroy {
  @Input() appAnimateNumber = 0;
  @Input() duration = 2000;
  
  private observer: IntersectionObserver | null = null;
  private hasAnimated = false;

  constructor(private el: ElementRef) {}

  ngAfterViewInit() {
    this.observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && !this.hasAnimated) {
        this.animate();
        this.hasAnimated = true;
      }
    }, { threshold: 0.1 });
    
    this.observer.observe(this.el.nativeElement);
  }

  private animate() {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / this.duration, 1);
      
      // Easing out function
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentVal = Math.floor(easeOutQuart * this.appAnimateNumber);
      
      this.el.nativeElement.innerHTML = currentVal.toLocaleString();
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        this.el.nativeElement.innerHTML = this.appAnimateNumber.toLocaleString();
      }
    };
    window.requestAnimationFrame(step);
  }

  ngOnDestroy() {
    if (this.observer) {
      this.observer.disconnect();
    }
  }
}
