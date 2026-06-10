import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardIdee } from './card-idee';

describe('CardIdee', () => {
  let component: CardIdee;
  let fixture: ComponentFixture<CardIdee>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardIdee],
    }).compileComponents();

    fixture = TestBed.createComponent(CardIdee);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
