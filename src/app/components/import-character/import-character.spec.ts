import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ImportCharacter } from './import-character';

describe('ImportCharacter', () => {
  let component: ImportCharacter;
  let fixture: ComponentFixture<ImportCharacter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImportCharacter],
    }).compileComponents();

    fixture = TestBed.createComponent(ImportCharacter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
