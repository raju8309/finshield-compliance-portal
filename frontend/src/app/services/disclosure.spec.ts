import { TestBed } from '@angular/core/testing';

import { Disclosure } from './disclosure';

describe('Disclosure', () => {
  let service: Disclosure;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Disclosure);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
