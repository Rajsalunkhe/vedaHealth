import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuvaranaSathvaComponent } from './suvarana-sathva.component';

describe('SuvaranaSathvaComponent', () => {
  let component: SuvaranaSathvaComponent;
  let fixture: ComponentFixture<SuvaranaSathvaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SuvaranaSathvaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SuvaranaSathvaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
