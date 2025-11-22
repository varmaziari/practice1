import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MediumTermGoalsPage } from './medium-term-goals-page';

describe('MediumTermGoalsPage', () => {
  let component: MediumTermGoalsPage;
  let fixture: ComponentFixture<MediumTermGoalsPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MediumTermGoalsPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MediumTermGoalsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
