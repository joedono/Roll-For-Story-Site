import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Playsets } from './playsets';

describe('Playsets', () => {
  let component: Playsets;
  let fixture: ComponentFixture<Playsets>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Playsets],
    }).compileComponents();

    fixture = TestBed.createComponent(Playsets);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
