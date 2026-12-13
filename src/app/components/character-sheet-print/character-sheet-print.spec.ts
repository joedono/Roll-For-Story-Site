import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CharacterSheetPrint } from './character-sheet-print';

describe('CharacterSheetPrint', () => {
  let component: CharacterSheetPrint;
  let fixture: ComponentFixture<CharacterSheetPrint>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CharacterSheetPrint],
    }).compileComponents();

    fixture = TestBed.createComponent(CharacterSheetPrint);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
