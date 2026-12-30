import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PrendreRDV } from './prendre-rdv';

describe('PrendreRDV', () => {
  let component: PrendreRDV;
  let fixture: ComponentFixture<PrendreRDV>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrendreRDV],
    }).compileComponents();

    fixture = TestBed.createComponent(PrendreRDV);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
