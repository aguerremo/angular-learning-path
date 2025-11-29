import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeroPageComponentHtml } from './hero-page.component.html';

describe('HeroPageComponentHtml', () => {
  let component: HeroPageComponentHtml;
  let fixture: ComponentFixture<HeroPageComponentHtml>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeroPageComponentHtml]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeroPageComponentHtml);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
