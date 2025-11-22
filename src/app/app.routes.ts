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
import { ShortTermGoalsPage } from './+pages/+private/short-term-goals-page/short-term-goals-page';
import { MediumTermGoalsPage } from './+pages/+private/medium-term-goals-page/medium-term-goals-page';
import { LongTermGoalsPage } from './+pages/+private/long-term-goals-page/long-term-goals-page';
import { DailyMemoriesPage } from './+pages/+private/daily-memories-page/daily-memories-page';
import { NotesPage } from './+pages/+private/notes-page/notes-page';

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
    {path:'private', component:PrivateTemplate, children:[
        {path:'short', component:ShortTermGoalsPage},
        {path:'medium', component:MediumTermGoalsPage},
        {path:'long', component:LongTermGoalsPage},
        {path:'dailymemories', component:DailyMemoriesPage},
        {path:'notes', component:NotesPage},
        {path:'', redirectTo:'short', pathMatch:'prefix'},
        {path:'**', redirectTo:'short'}
    ]},
    {path:'', redirectTo:'TemplatePublic', pathMatch:'full'},
    {path:'**',redirectTo:'TemplatePubmlic'}
    
];
