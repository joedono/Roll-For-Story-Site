import { Routes } from '@angular/router';
import { Glossary } from './components/glossary/glossary';
import { Playsets } from './components/playsets/playsets';

export const routes: Routes = [
    { path: 'glossary', component: Glossary },
    { path: 'creation', component: Glossary },
    { path: '', component: Playsets },
];
