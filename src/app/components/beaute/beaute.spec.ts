import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Beaute } from './beaute';

describe('Beaute', () => {
  let component: Beaute;
  let fixture: ComponentFixture<Beaute>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Beaute],
    }).compileComponents();

    fixture = TestBed.createComponent(Beaute);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
