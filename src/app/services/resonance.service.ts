import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Theme {
  id?: number;
  name: string;
  isDefault: boolean;
}

export interface UserResonance {
  id?: number;
  theme: Theme;
  note: string;
}

@Injectable({
  providedIn: 'root'
})
export class ResonanceService {
  private apiUrl = 'http://localhost:8080/api/resonances';

  constructor(private http: HttpClient) { }

  getAllThemes(): Observable<Theme[]> {
    return this.http.get<Theme[]>(`${this.apiUrl}/themes`);
  }

  saveResonance(movieId: number, themeName: string, note: string): Observable<UserResonance> {
    const params = new HttpParams().set('themeName', themeName);
    return this.http.post<UserResonance>(`${this.apiUrl}/${movieId}`, note, { params });
  }

  getMovieResonances(movieId: number): Observable<UserResonance[]> {
    return this.http.get<UserResonance[]>(`${this.apiUrl}/movie/${movieId}`);
  }

  getUserArchive(): Observable<UserResonance[]> {
    return this.http.get<UserResonance[]>(`${this.apiUrl}/user`);
  }
}
