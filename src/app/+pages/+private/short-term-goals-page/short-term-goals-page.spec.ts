import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShortTermGoalsPage } from './short-term-goals-page';

describe('ShortTermGoalsPage', () => {
  let component: ShortTermGoalsPage;
  let fixture: ComponentFixture<ShortTermGoalsPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShortTermGoalsPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShortTermGoalsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
