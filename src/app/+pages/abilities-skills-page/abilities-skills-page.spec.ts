import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AbilitiesSkillsPage } from './abilities-skills-page';

describe('AbilitiesSkillsPage', () => {
  let component: AbilitiesSkillsPage;
  let fixture: ComponentFixture<AbilitiesSkillsPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AbilitiesSkillsPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AbilitiesSkillsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
