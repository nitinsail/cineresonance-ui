import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ResonanceService, UserResonance } from '../../services/resonance.service';
import { RouterModule } from '@angular/router';

interface MovieGroup {
  id: number;
  title: string;
  posterUrl: string;
  resonances: UserResonance[];
}

@Component({
  selector: 'app-archive',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './archive.component.html',
  styleUrl: './archive.component.scss'
})
export class ArchiveComponent implements OnInit {
  movieGroups: MovieGroup[] = [];
  loading = true;

  constructor(private resonanceService: ResonanceService) {}

  ngOnInit(): void {
    this.resonanceService.getUserArchive().subscribe({
      next: (data) => {
        this.groupResonances(data);
        this.loading = false;
      },
      error: (err) => {
        console.error('Failed to load archive', err);
        this.loading = false;
      }
    });
  }

  private groupResonances(data: any[]): void {
    const groups = new Map<number, MovieGroup>();

    data.forEach(res => {
      const movieId = res.movie.id;
      if (!groups.has(movieId)) {
        groups.set(movieId, {
          id: movieId,
          title: res.movie.title,
          posterUrl: res.movie.posterUrl,
          resonances: []
        });
      }
      groups.get(movieId)?.resonances.push(res);
    });

    this.movieGroups = Array.from(groups.values());
  }
}
