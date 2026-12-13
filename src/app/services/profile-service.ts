import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ProfileDto } from '../models/profileDto';
import { FilmSearchResult } from '../models/filmSearchResult';

@Injectable({
  providedIn: 'root',
})
export class ProfileService {
  constructor(private http: HttpClient){}

  getPopularMovies(query: string): Observable<FilmSearchResult[]> {
    console.log("in the pop movie method");
    return this.http.get<FilmSearchResult[]>('http://localhost:5142/api/film/', { params: { query } });
  }


  async getProfile(): Promise<Observable<ProfileDto>> {
    return await this.http.get<ProfileDto>('http://localhost:5142/api/profile');
  }
}
