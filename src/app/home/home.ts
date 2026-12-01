import { Component, Input } from '@angular/core';
import { ProfileDto } from '../models/profileDto';
import { ProfileService } from '../services/profile-service';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
 
@Component({
  selector: 'app-home',
  imports: [AsyncPipe],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  constructor(private profileService: ProfileService){}

  profile$!: Observable<ProfileDto>;

  async ngOnInit(): Promise<void> {
    this.profile$ = await this.profileService.getProfile();
  }
}
