import { Routes } from '@angular/router';
import { Glossary } from './components/glossary/glossary';
import { Playsets } from './components/playsets/playsets';
import { NewCharacter } from './components/new-character/new-character';
import { CreationType } from './components/creation-type/creation-type';
import { ImportCharacter } from './components/import-character/import-character';
import { LevelUpCharacter } from './components/level-up-character/level-up-character';
import { Card } from './components/card/card';
import { Quality } from './components/quality/quality';
import { Name } from './components/name/name';
import { CharacterSheet } from './components/character-sheet/character-sheet';
import { CharacterSheetPrint } from './components/character-sheet-print/character-sheet-print';

export const routes: Routes = [
    { path: 'glossary', component: Glossary },
    { path: 'print', component: CharacterSheetPrint },
    { path: 'character-sheet', component: CharacterSheet },
    { path: 'name', component: Name },
    { path: 'quality', component: Quality },
    { path: 'card', component: Card },
    { path: 'new-character', component: NewCharacter },
    { path: 'level-up-character', component: LevelUpCharacter },
    { path: 'import-character', component: ImportCharacter },
    { path: 'creation', component: CreationType },
    { path: 'playsets', component: Playsets },
    { path: '', component: Playsets },
];
