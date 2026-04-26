import { Routes } from '@angular/router';
import { CinemaHallComponent } from './components/cinema-hall/cinema-hall.component';
import { ResonanceWorkshopComponent } from './components/resonance-workshop/resonance-workshop.component';
import { ArchiveComponent } from './components/archive/archive.component';

export const routes: Routes = [
  { path: '', component: CinemaHallComponent },
  { path: 'resonance/:id', component: ResonanceWorkshopComponent },
  { path: 'archive', component: ArchiveComponent },
  { path: '**', redirectTo: '' }
];
