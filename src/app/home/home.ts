import { Component, Input } from '@angular/core';
import { ProfileDto } from '../models/profileDto';
import { TmdbMovie } from '../models/tmdbMovie';
import { ProfileService } from '../services/profile-service';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { FeaturedReviewComponent } from '../featured-review-component/featured-review-component';
 
@Component({
  selector: 'app-home',
  imports: [AsyncPipe, FeaturedReviewComponent],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  constructor(private profileService: ProfileService){}

  profile$!: Observable<ProfileDto>;

  movies$: TmdbMovie[] = [];

  getPopularFilms(): void {
    this.profileService.getPopularMovies().subscribe({
      next: films => {
        this.movies$ = films;
      }
    });
  }

  async ngOnInit(): Promise<void> {
    this.profile$ = await this.profileService.getProfile();
  }
}
