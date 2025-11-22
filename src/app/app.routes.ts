import { Routes } from '@angular/router';
import { HomePage } from './+pages/home-page/home-page';
import { AboutMePage } from './+pages/about-me-page/about-me-page';
import { InterestsPage } from './+pages/interests-page/interests-page';
import { EntertainmentsPage } from './+pages/entertainments-page/entertainments-page';
import { AbilitiesSkillsPage } from './+pages/abilities-skills-page/abilities-skills-page';
import { SportsPage } from './+pages/sports-page/sports-page';
import { TemplatePage } from './+pages/template-page/template-page';
import { LoginPage } from './+pages/login-page/login-page';
import { PrivateTemplate } from './+pages/+private/private-template/private-template';

export const routes: Routes = [
    {path:'TemplatePublic', component:TemplatePage, children:[
        { path: 'Home', component: HomePage },
        { path: 'AboutMe', component: AboutMePage },
        { path: 'Interests', component: InterestsPage },
        { path: 'Entertainments', component: EntertainmentsPage },
        { path: 'AbilitiesSkills', component: AbilitiesSkillsPage },
        { path: 'Sports', component: SportsPage },
        {path:'login', component:LoginPage},
        { path: '', redirectTo: 'Home', pathMatch:'prefix' },
        { path: '**', redirectTo: 'Home' },
    ]},
    {path:'private', component:PrivateTemplate},
    {path:'', redirectTo:'TemplatePublic', pathMatch:'full'},
    {path:'**',redirectTo:'TemplatePubmlic'}
    
];
