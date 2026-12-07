import { TestBed } from '@angular/core/testing';
import { CharacterBuilder } from './character-builder';

describe('CharacterBuilder', () => {
  let service: CharacterBuilder;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CharacterBuilder);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
