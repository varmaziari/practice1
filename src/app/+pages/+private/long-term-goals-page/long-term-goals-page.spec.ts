import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LongTermGoalsPage } from './long-term-goals-page';

describe('LongTermGoalsPage', () => {
  let component: LongTermGoalsPage;
  let fixture: ComponentFixture<LongTermGoalsPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LongTermGoalsPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LongTermGoalsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
