import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Movie } from '../../services/movie.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-reflection-canvas',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './reflection-canvas.component.html',
  styleUrl: './reflection-canvas.component.scss'
})
export class ReflectionCanvasComponent {
  @Input() movie!: Movie;
  @Input() mappingData!: { [key: string]: string }; // Raw data from workshop
  @Output() close = new EventEmitter<void>();

  today = new Date();

  // The template asks for selectedThemes as an array of names
  get selectedThemes(): string[] {
    return Object.keys(this.mappingData || {});
  }

  getNote(theme: string): string {
    return this.mappingData[theme] || 'This film resonated deeply...';
  }
}
