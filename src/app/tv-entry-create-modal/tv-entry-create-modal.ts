import { ChangeDetectorRef, Component, EventEmitter, Input, Output } from '@angular/core';
import { ProfileService } from '../services/profile-service';
import { FilmEntryCreateDto } from '../models/filmEntryCreateDto';
import { catchError, debounceTime, distinctUntilChanged, finalize, of, Subject, switchMap, takeUntil, tap } from 'rxjs';
import { FormsModule, NgForm } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';
import { TVSearchResult } from '../models/tvSearchResult';

@Component({
  imports: [FormsModule, NgIf, NgFor],
  selector: 'app-tv-entry-create-modal',
  styleUrl: './tv-entry-create-modal.css',
  templateUrl: './tv-entry-create-modal.html',
})
export class TvEntryCreateModal {
  @Input()
  section!: string;

  constructor(private profileService: ProfileService,
    private cdr: ChangeDetectorRef
  ) {}

  searchTerm = '';
  results: TVSearchResult[] = [];
  selectedShow: TVSearchResult | null = null;
  isSearching = false;

  @Output()
  saved = new EventEmitter<FilmEntryCreateDto>();

  private readonly searchTerms = new Subject<string>();
  private readonly destroy$ = new Subject<void>();

  filmId = 0;
  title = '';
  director = '';
  writer = '';
  year = '';
  overview = '';
  rating = 0;
  review = '';
  dateWatched = '';
  posterPath = '';

  @Output() close = new EventEmitter<void>();

  closeModal(): void {
    this.close.emit();
  }

  selectShow(film: TVSearchResult): void {
    this.selectedShow = film;
    this.searchTerm = '';
    this.results = [];
    console.log("selected show: ");
    console.log(this.selectedShow);
  }

  onSearchChange(term: string): void {
    this.searchTerms.next(term);
    console.log(this.searchTerms);
  }

  reloadReviews(): void {
    console.log("reviews reloaded");
    this.cdr.markForCheck();
  }

  save(): void {
    if (this.selectedShow == null) {
      console.log("must select film");
    }
    else{
      const filmId = this.selectedShow!.id;
      const title = this.selectedShow.name.trim();
      const director = "";
      const writer = "";
      const year = Number(this.selectedShow.first_air_date.substring(0, 4));
      const overview = this.selectedShow!.overview.trim();
      const rating = this.rating;
      const review = this.review;
      const dateWatched = this.dateWatched.trim();
      const posterPath = this.selectedShow.poster_path;

      const filmEntry: FilmEntryCreateDto = {
        filmId: filmId,
        title: title,
        director: director,
        writer: writer,
        year: year,
        overview: overview,
        rating: rating,
        review: review,
        dateWatched: dateWatched,
        posterPath: posterPath,
      }

      // this.saved.emit(filmEntry);

      console.log("film: ")
      console.log(filmEntry);
      this.profileService.createTVEntry(filmEntry).subscribe({
        next: createdEntry => {
          this.reloadReviews();
        }
      });
    }
  }

  ngOnInit(): void {
    if (this.section == "TV") {
      this.searchTerms.pipe(
        debounceTime(300),
        distinctUntilChanged(),
        tap(() => {
          this.isSearching = true;
        }),

        switchMap(term => {
          if (!term.trim()) {
            this.isSearching = false;
            return of([]);
          }

          return this.profileService.searchTV(term.trim()).pipe(
            catchError(() => {
              return of([]);
            }),
            finalize(() => this.isSearching = false)
          );
        }),
        takeUntil(this.destroy$)
      ).subscribe(results => {
        this.results = results;
        console.log(this.results);
        this.cdr.markForCheck();
      })
    }
    
  }

}
