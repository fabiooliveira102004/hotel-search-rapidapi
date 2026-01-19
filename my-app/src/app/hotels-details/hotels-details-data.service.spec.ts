import { TestBed } from '@angular/core/testing';

import { HotelsDetailsDataService } from './hotels-details-data.service';

describe('HotelsDetailsDataService', () => {
  let service: HotelsDetailsDataService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HotelsDetailsDataService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
