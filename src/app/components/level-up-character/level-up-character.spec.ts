import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LevelUpCharacter } from './level-up-character';

describe('LevelUpCharacter', () => {
  let component: LevelUpCharacter;
  let fixture: ComponentFixture<LevelUpCharacter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LevelUpCharacter],
    }).compileComponents();

    fixture = TestBed.createComponent(LevelUpCharacter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
