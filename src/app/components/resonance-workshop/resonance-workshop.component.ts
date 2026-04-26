import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Movie, MovieService } from '../../services/movie.service';
import { ResonanceService, Theme, UserResonance } from '../../services/resonance.service';
import { ReflectionCanvasComponent } from '../reflection-canvas/reflection-canvas.component';

@Component({
  selector: 'app-resonance-workshop',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, ReflectionCanvasComponent],
  templateUrl: './resonance-workshop.component.html',
  styleUrl: './resonance-workshop.component.scss'
})
export class ResonanceWorkshopComponent implements OnInit {
  movie?: Movie;
  availableThemes: Theme[] = [];
  
  // The Session Buffer: Persistent text for this session
  themeNotes: { [key: string]: string } = {}; 
  
  // The Selection Set: Which themes actually go to the summary
  selectedThemeNames: Set<string> = new Set();
  
  activeThemeName?: string;
  isSummaryVisible = false;

  get hasSelections(): boolean {
    return this.selectedThemeNames.size > 0;
  }

  constructor(
    private route: ActivatedRoute,
    private movieService: MovieService,
    private resonanceService: ResonanceService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.movieService.getMovieById(id).subscribe(data => this.movie = data);
      this.resonanceService.getAllThemes().subscribe(data => this.availableThemes = data);
    }
  }

  toggleTheme(themeName: string): void {
    if (this.selectedThemeNames.has(themeName)) {
      this.selectedThemeNames.delete(themeName);
      if (this.activeThemeName === themeName) this.activeThemeName = undefined;
    } else {
      this.selectedThemeNames.add(themeName);
      if (this.themeNotes[themeName] === undefined) {
        this.themeNotes[themeName] = '';
      }
      this.activeThemeName = themeName;
    }
  }

  editTheme(themeName: string, event: Event): void {
    event.stopPropagation();
    this.activeThemeName = themeName;
  }

  isSelected(themeName: string): boolean {
    return this.selectedThemeNames.has(themeName);
  }

  closeJournal(): void {
    this.activeThemeName = undefined;
  }

  resetNote(): void {
    if (this.activeThemeName) {
      this.themeNotes[this.activeThemeName] = '';
    }
  }

  addCustomTheme(name: string): void {
    const cleanName = name.trim();
    if (cleanName && !this.availableThemes.find(t => t.name.toLowerCase() === cleanName.toLowerCase())) {
      const newTheme: Theme = { name: cleanName, isDefault: false };
      this.availableThemes.push(newTheme);
      this.toggleTheme(cleanName);
    }
  }

  completeMapping(): void {
    if (!this.movie) return;

    this.selectedThemeNames.forEach(themeName => {
      const note = this.themeNotes[themeName];
      this.resonanceService.saveResonance(this.movie!.id, themeName, note).subscribe();
    });

    this.isSummaryVisible = true;
  }

  // Helper for the summary component
  getMappingForSummary(): { themeName: string, note: string }[] {
    return Array.from(this.selectedThemeNames).map(name => ({
      themeName: name,
      note: this.themeNotes[name] || ''
    }));
  }
}
