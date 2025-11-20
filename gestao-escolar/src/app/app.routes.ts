import { Routes } from '@angular/router';
import { AlunoList } from './aluno/aluno-list/aluno-list';
import { AlunoAdd } from './aluno/aluno-add/aluno-add';
export const routes: Routes = [
    { path: '', component: AlunoList },
    { path: 'novo', component: AlunoAdd },
    { path: '**', redirectTo: '' }
];