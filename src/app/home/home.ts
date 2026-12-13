import { Component, Input } from '@angular/core';
import { ProfileDto } from '../models/profileDto';
import { FilmSearchResult } from '../models/filmSearchResult';
import { ProfileService } from '../services/profile-service';
import { Observable } from 'rxjs';
import { AsyncPipe, NgIf, NgSwitch, NgSwitchCase } from '@angular/common';
import { FeaturedReviewComponent } from '../featured-review-component/featured-review-component';
import { SectionTabComponent, TabItem } from '../section-tab-component/section-tab-component';
import { ReviewsSection } from '../reviews-section/reviews-section';
import { NgModel } from '@angular/forms';
 
@Component({
  selector: 'app-home',
  imports: [AsyncPipe, FeaturedReviewComponent, NgIf, SectionTabComponent, NgSwitch, NgSwitchCase, ReviewsSection],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  constructor(private profileService: ProfileService){}

  profile$!: Observable<ProfileDto>;

  movies$: FilmSearchResult[] = [];

  tabs: TabItem[] = [
    { id: 'film', label: 'Film' },
    { id: 'tv', label: 'TV' },
    { id: 'literature', label: 'Literature' },
    { id: 'music', label: 'Music' }
  ];

  activeTab = 'film';

  OnTabChange(tabId: string): void {
    this.activeTab = tabId;
  }

  getPopularFilms(): void {
    this.profileService.getPopularMovies("test").subscribe({
      next: films => {
        this.movies$ = films;
      }
    });
  }

  async ngOnInit(): Promise<void> {
    this.profile$ = await this.profileService.getProfile();
  }
}
