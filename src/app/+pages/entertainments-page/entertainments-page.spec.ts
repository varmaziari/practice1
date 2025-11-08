import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EntertainmentsPage } from './entertainments-page';

describe('EntertainmentsPage', () => {
  let component: EntertainmentsPage;
  let fixture: ComponentFixture<EntertainmentsPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EntertainmentsPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EntertainmentsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
