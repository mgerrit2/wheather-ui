import { TestBed } from '@angular/core/testing';

import { BelgiumMunicipalityService } from './belgium-municipality-service';

describe('BelgiumMunicipalityService', () => {
  let service: BelgiumMunicipalityService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BelgiumMunicipalityService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
