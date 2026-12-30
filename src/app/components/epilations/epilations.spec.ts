import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Epilations } from './epilations';

describe('Epilations', () => {
  let component: Epilations;
  let fixture: ComponentFixture<Epilations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Epilations],
    }).compileComponents();

    fixture = TestBed.createComponent(Epilations);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
