import { TestBed } from '@angular/core/testing';

import { Movieservices } from './movieservices';

describe('Movieservices', () => {
  let service: Movieservices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Movieservices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
