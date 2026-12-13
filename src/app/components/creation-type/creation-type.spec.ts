import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CreationType } from './creation-type';

describe('CreationType', () => {
  let component: CreationType;
  let fixture: ComponentFixture<CreationType>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreationType],
    }).compileComponents();

    fixture = TestBed.createComponent(CreationType);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
