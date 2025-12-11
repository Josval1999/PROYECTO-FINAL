import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Dashboardclient } from './dashboardclient';

describe('Dashboardclient', () => {
  let component: Dashboardclient;
  let fixture: ComponentFixture<Dashboardclient>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dashboardclient]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Dashboardclient);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
