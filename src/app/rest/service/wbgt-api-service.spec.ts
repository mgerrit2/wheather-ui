import { TestBed } from '@angular/core/testing';

import { WbgtApiService } from './wbgt-api-service';

describe('WbgtApiService', () => {
  let service: WbgtApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(WbgtApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
