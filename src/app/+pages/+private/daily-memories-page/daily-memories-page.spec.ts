import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DailyMemoriesPage } from './daily-memories-page';

describe('DailyMemoriesPage', () => {
  let component: DailyMemoriesPage;
  let fixture: ComponentFixture<DailyMemoriesPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DailyMemoriesPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DailyMemoriesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
