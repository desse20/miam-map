import { TestBed } from '@angular/core/testing';

import { FoodingService } from './fooding.service';

describe('FoodingService', () => {
  let service: FoodingService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FoodingService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
