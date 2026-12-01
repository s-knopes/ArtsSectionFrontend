import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ProfileDto } from '../models/profileDto';

@Injectable({
  providedIn: 'root',
})
export class ProfileService {
  constructor(private http: HttpClient){}

  async getProfile(): Promise<Observable<ProfileDto>> {
    return await this.http.get<ProfileDto>('http://localhost:5142/api/profile');
  }
}
