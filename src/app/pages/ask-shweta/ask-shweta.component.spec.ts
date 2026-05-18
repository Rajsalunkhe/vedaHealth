import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AskShwetaComponent } from './ask-shweta.component';

describe('AskShwetaComponent', () => {
  let component: AskShwetaComponent;
  let fixture: ComponentFixture<AskShwetaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AskShwetaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AskShwetaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
