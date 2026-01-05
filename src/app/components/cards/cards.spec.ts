import { ComponentFixture, TestBed } from '@angular/core/testing';

import { cards } from './cards';

describe('Cards', () => {
  let component: cards;
  let fixture: ComponentFixture<cards>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [cards]
    })
    .compileComponents();

    fixture = TestBed.createComponent(cards);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
