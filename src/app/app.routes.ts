import { Route } from '@angular/router';
import { Login } from './features/login/login';
import { Register } from './features/register/register';
import { Authpage } from './features/auth-page/authpage';
import { Forgotpasswoed } from './features/forgot-password/forgotpasswoed';
import { AccountsSettings } from './features/accounts-settings/accounts-settings';
import { Diplomas } from './features/diplomas/diplomas';
import { Main } from './layout/main/main';
import { DiplomaDetails } from './features/diplomas/Components/diploma-details/diploma-details';
import { Exam } from './features/exam/exam';
import { ExamResult } from './features/exam/components/exam-result/exam-result';
import { ProfileSettings } from './features/profile-settings/profile-settings';
import { ChangePassword } from './features/change-password/change-password';

export const appRoutes: Route[] = [
    {path:'' ,redirectTo:'main/diplomas', pathMatch:'full'},
    { path: 'auth', component: Authpage , children:[
        {path: 'login' , component: Login , title:"Exam APP | Login"},
        {path: 'register' , component: Register , title:"Exam APP | Register"},
        {path: 'forgotPassword' , component: Forgotpasswoed , title:"Exam APP | forgotpassword"},
    ]},
    {
        path: 'main',
        component: Main,
        children: [
            { path: '', redirectTo: 'diplomas', pathMatch: 'full' },
            { path: 'diplomas', component: Diplomas, title: 'Exam APP | Diplomas'},
            {path: 'diploma/:id' , component:DiplomaDetails, title:'Exam App | Diploma'},
            {path: 'exam/:id' , component:Exam, title:'Exam App | Diploma' , children:[
                {path : 'review' , component:ExamResult , title:'Exam App | Exam results'}
            ]},
            { path: 'accounts', component: AccountsSettings, title: 'Exam APP | Account Settings' , children:[
                {path:'' , redirectTo: 'profile' , pathMatch:'full'},
                {path:'profile' , component:ProfileSettings , title:'Exam App | Change Account Profile'},
                {path:'changePassword' , component:ChangePassword , title:'Exam App | Change Account Profile'}
            ] },
        ],
    },
];
