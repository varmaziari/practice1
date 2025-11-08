import { Routes } from '@angular/router';
import { HomePage } from './+pages/home-page/home-page';
import { AboutMePage } from './+pages/about-me-page/about-me-page';
import { InterestsPage } from './+pages/interests-page/interests-page';
import { EntertainmentsPage } from './+pages/entertainments-page/entertainments-page';
import { AbilitiesSkillsPage } from './+pages/abilities-skills-page/abilities-skills-page';
import { SportsPage } from './+pages/sports-page/sports-page';

export const routes: Routes = [
    { path: 'Home', component: HomePage },
    { path: 'AboutMe', component: AboutMePage },
    { path: 'Interests', component: InterestsPage },
    { path: 'Entertainments', component: EntertainmentsPage },
    { path: 'AbilitiesSkills', component: AbilitiesSkillsPage },
    { path: 'Sports', component: SportsPage },
    { path: '', redirectTo: '/Home', pathMatch: 'full' },
    { path: '**', redirectTo: '/Home' }
];
