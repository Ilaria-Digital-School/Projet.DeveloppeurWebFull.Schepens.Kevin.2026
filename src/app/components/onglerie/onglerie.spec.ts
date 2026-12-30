import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Onglerie } from './onglerie';

describe('Onglerie', () => {
  let component: Onglerie;
  let fixture: ComponentFixture<Onglerie>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Onglerie],
    }).compileComponents();

    fixture = TestBed.createComponent(Onglerie);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
