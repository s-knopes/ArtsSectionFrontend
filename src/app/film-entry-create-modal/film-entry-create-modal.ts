import { ChangeDetectorRef, Component, EventEmitter, Input, Output } from '@angular/core';
import { FilmSearchResult } from '../models/filmSearchResult';
import { catchError, debounceTime, distinctUntilChanged, finalize, of, Subject, switchMap, takeUntil, tap } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { FilmEntryCreateDto } from '../models/filmEntryCreateDto';
import { ProfileService } from '../services/profile-service';
import { NgFor, NgIf } from '@angular/common';

@Component({
  imports: [FormsModule, NgIf, NgFor],
  selector: 'app-film-entry-create-modal',
  styleUrl: './film-entry-create-modal.css',
  templateUrl: './film-entry-create-modal.html',
})
export class FilmEntryCreateModal {

  @Input()
  section!: string;

  constructor(private profileService: ProfileService,
    private cdr: ChangeDetectorRef
  ) {}

  searchTerm = '';
  results: FilmSearchResult[] = [];
  selectedFilm: FilmSearchResult | null = null;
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

  selectFilm(film: FilmSearchResult): void {
    this.selectedFilm = film;
    this.searchTerm = '';
    this.results = [];
    console.log(this.selectedFilm);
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
    if (this.selectedFilm == null) {
      console.log("must select film");
    }
    else{
      const filmId = this.selectedFilm!.id;
      const title = this.selectedFilm.title.trim();
      const director = "";
      const writer = "";
      const year = Number(this.selectedFilm.release_date.substring(0, 4));
      const overview = this.selectedFilm!.overview.trim();
      const rating = this.rating;
      const review = this.review;
      const dateWatched = this.dateWatched.trim();
      const posterPath = this.selectedFilm.poster_path;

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
      this.profileService.createFilmEntry(filmEntry).subscribe({
        next: createdEntry => {
          this.reloadReviews();
        }
      });
    }
  }

  ngOnInit(): void {
    if (this.section == "Film") {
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

          return this.profileService.searchFilms(term.trim()).pipe(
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
