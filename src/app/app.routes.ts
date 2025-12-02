import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { CharacterListComponent } from './features/characters/character-list/character-list.component';
import { CharacterDetailComponent } from './features/characters/character-detail/character-detail.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'characters', component: CharacterListComponent },
  { path: 'characters/:id', component: CharacterDetailComponent },
  { path: '**', redirectTo: '' }
];
