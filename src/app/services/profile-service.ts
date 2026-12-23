import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ProfileDto } from '../models/profileDto';
import { FilmSearchResult } from '../models/filmSearchResult';
import { FilmEntryCreateDto } from '../models/filmEntryCreateDto';
import { FilmEntryDto } from '../models/filmEntryDto';
import { TVSearchResult } from '../models/tvSearchResult';

@Injectable({
  providedIn: 'root',
})
export class ProfileService {
  constructor(private http: HttpClient){}

  createFilmEntry(filmEntry: FilmEntryCreateDto): Observable<FilmEntryCreateDto> {
    return this.http.post<FilmEntryCreateDto>('http://localhost:5142/api/film/create-entry', filmEntry);
  }

  createTVEntry(filmEntry: FilmEntryCreateDto): Observable<FilmEntryCreateDto> {
    return this.http.post<FilmEntryCreateDto>('http://localhost:5142/api/tv/create-entry', filmEntry);
  }

  getFilmEntries(): Observable<FilmEntryDto[]> {
    return this.http.get<FilmEntryDto[]>('http://localhost:5142/api/film/entries');
  }

  getTVEntries(): Observable<FilmEntryDto[]> {
    return this.http.get<FilmEntryDto[]>('http://localhost:5142/api/tv/entries');
  }

  searchFilms(query: string): Observable<FilmSearchResult[]> {
    return this.http.get<FilmSearchResult[]>('http://localhost:5142/api/film/search', { params: { query } });
  }

  searchTV(query: string): Observable<TVSearchResult[]> {
    return this.http.get<TVSearchResult[]>('http://localhost:5142/api/tv/search', { params: { query } });
  }

  async getProfile(): Promise<Observable<ProfileDto>> {
    return await this.http.get<ProfileDto>('http://localhost:5142/api/profile');
  }
}
