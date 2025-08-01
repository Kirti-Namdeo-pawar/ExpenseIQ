import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainExpense } from './main-expense';

describe('MainExpense', () => {
  let component: MainExpense;
  let fixture: ComponentFixture<MainExpense>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainExpense]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MainExpense);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
