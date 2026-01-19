import { TestBed } from '@angular/core/testing';

import { RapidapiDataService } from './rapidapi-data.service';

describe('RapidapiDataService', () => {
  let service: RapidapiDataService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RapidapiDataService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
