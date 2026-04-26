import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Movie, MovieService } from '../../services/movie.service';

@Component({
  selector: 'app-cinema-hall',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cinema-hall.component.html',
  styleUrl: './cinema-hall.component.scss'
})
export class CinemaHallComponent implements OnInit {
  movies: Movie[] = [];
  loading = true;

  constructor(private movieService: MovieService) {}

  ngOnInit(): void {
    this.movieService.getAllMovies().subscribe({
      next: (data) => {
        this.movies = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Failed to load movies', err);
        this.loading = false;
      }
    });
  }
}
