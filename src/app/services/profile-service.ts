import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ProfileDto } from '../models/profileDto';
import { TmdbMovie } from '../models/tmdbMovie';

@Injectable({
  providedIn: 'root',
})
export class ProfileService {
  constructor(private http: HttpClient){}

  getPopularMovies(): Observable<TmdbMovie[]> {
    console.log("in the pop movie method");
    return this.http.get<TmdbMovie[]>('http://localhost:5142/api/film/popular');
  }


  async getProfile(): Promise<Observable<ProfileDto>> {
    return await this.http.get<ProfileDto>('http://localhost:5142/api/profile');
  }
}
