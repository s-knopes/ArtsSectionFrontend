import { NgIf, NgForOf } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FilmEntryCreateDto } from '../models/filmEntryCreateDto';
import { FormsModule } from '@angular/forms';
import { FilmSearchResult } from '../models/filmSearchResult';
import { catchError, debounceTime, distinctUntilChanged, finalize, of, Subject, switchMap, takeUntil, tap } from 'rxjs';
import { ProfileService } from '../services/profile-service';
import { FilmEntryCreateModal } from '../film-entry-create-modal/film-entry-create-modal';
import { FilmEntryDto } from '../models/filmEntryDto';

@Component({
  imports: [NgIf, FormsModule, FilmEntryCreateModal],
  selector: 'app-reviews-section',
  styleUrl: './reviews-section.css',
  templateUrl: './reviews-section.html',
})
export class ReviewsSection {
  @Input()
  section!: string;

  reviews: FilmEntryDto[] = [];

  constructor(private profileService: ProfileService) {}

  showCreateModal = false;

  openCreateModal(): void {
    this.showCreateModal = true;
    console.log("showing now");
  }

  closeCreateModal(): void {
    this.showCreateModal = false;
  }

  ngOnInit(): void {
    // ToDo: switch based on section
    this.profileService.getFilmEntries().subscribe({
      next: reviews => {
        console.log("review:")
        console.log(reviews);
        this.reviews = reviews;
      }
    });
  }

}
