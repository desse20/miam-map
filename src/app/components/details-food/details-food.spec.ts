import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailsFood } from './details-food';

describe('DetailsFood', () => {
  let component: DetailsFood;
  let fixture: ComponentFixture<DetailsFood>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailsFood],
    }).compileComponents();

    fixture = TestBed.createComponent(DetailsFood);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
