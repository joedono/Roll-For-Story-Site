import { TestBed } from '@angular/core/testing';
import { PlaysetsApi } from './playsets-api';

describe('PlaysetsApi', () => {
  let service: PlaysetsApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PlaysetsApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
