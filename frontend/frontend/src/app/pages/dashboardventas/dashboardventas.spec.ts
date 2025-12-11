import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Dashboardventas } from './dashboardventas';

describe('Dashboardventas', () => {
  let component: Dashboardventas;
  let fixture: ComponentFixture<Dashboardventas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dashboardventas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Dashboardventas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
