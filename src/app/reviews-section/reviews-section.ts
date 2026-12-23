import { NgIf, NgForOf, NgSwitch, NgSwitchCase } from '@angular/common';
import { ChangeDetectorRef, Component, EventEmitter, Input, Output } from '@angular/core';
import { FilmEntryCreateDto } from '../models/filmEntryCreateDto';
import { FormsModule } from '@angular/forms';
import { FilmSearchResult } from '../models/filmSearchResult';
import { catchError, debounceTime, distinctUntilChanged, finalize, of, Subject, switchMap, takeUntil, tap } from 'rxjs';
import { ProfileService } from '../services/profile-service';
import { FilmEntryCreateModal } from '../film-entry-create-modal/film-entry-create-modal';
import { FilmEntryDto } from '../models/filmEntryDto';
import { TvEntryCreateModal } from '../tv-entry-create-modal/tv-entry-create-modal';
import { LiteratureEntryCreateModal } from '../literature-entry-create-modal/literature-entry-create-modal';
import { MusicEntryCreateModal } from '../music-entry-create-modal/music-entry-create-modal';

@Component({
  imports: [NgIf, FormsModule, FilmEntryCreateModal, NgSwitch, NgSwitchCase, TvEntryCreateModal, LiteratureEntryCreateModal, MusicEntryCreateModal],
  selector: 'app-reviews-section',
  styleUrl: './reviews-section.css',
  templateUrl: './reviews-section.html',
})
export class ReviewsSection {
  @Input()
  section!: string;

  reviews: FilmEntryDto[] = [];

  constructor(private profileService: ProfileService,
    private cdr: ChangeDetectorRef
  ) {}

  showCreateModal = false;

  openCreateModal(): void {
    this.showCreateModal = true;
    console.log("showing now");
    console.log("section: " + this.section);
  }

  closeCreateModal(): void {
    this.showCreateModal = false;
  }

  ngOnInit(): void {
    // ToDo: switch based on section
    if (this.section == "Film") {
      this.profileService.getFilmEntries().subscribe({
        next: reviews => {
          console.log("review:")
          console.log(reviews);
          this.reviews = reviews;
          this.cdr.markForCheck();
        }
      });
    }

    if (this.section == "TV") {
      this.profileService.getTVEntries().subscribe({
        next: reviews => {
          console.log("review:")
          console.log(reviews);
          this.reviews = reviews;
          this.cdr.markForCheck();
        }
      });
    }
    
  }

}
