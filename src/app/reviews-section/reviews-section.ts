import { NgIf, NgForOf } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FilmEntryCreateDto } from '../models/filmEntryCreateDto';
import { FormsModule } from '@angular/forms';
import { FilmSearchResult } from '../models/filmSearchResult';
import { catchError, debounceTime, distinctUntilChanged, finalize, of, Subject, switchMap, takeUntil, tap } from 'rxjs';
import { ProfileService } from '../services/profile-service';

@Component({
  imports: [NgIf, FormsModule, NgForOf],
  selector: 'app-reviews-section',
  styleUrl: './reviews-section.css',
  templateUrl: './reviews-section.html',
})
export class ReviewsSection {
  @Input()
  section!: string;

  searchTerm = '';
  results: FilmSearchResult[] = [];
  selectedFilm: FilmSearchResult | null = null;
  isSearching = false;

  private readonly searchTerms = new Subject<string>();
  private readonly destroy$ = new Subject<void>();

  constructor(private profileService: ProfileService) {}

  showCreateModal = false;

  @Output()
  saved = new EventEmitter<FilmEntryCreateDto>();

  filmId = 0;
  title = '';
  director = '';
  writer = '';
  year = 0;
  overview = '';
  rating = 0;
  dateWatched = '';

  save(): void {
    const filmId = this.filmId;
    const title = this.title.trim();
    const director = this.director.trim();
    const writer = this.writer.trim();
    const year = this.year;
    const overview = this.overview.trim();
    const rating = this.rating;
    const dateWatched = this.dateWatched.trim();

    const filmEntry: FilmEntryCreateDto = {
      filmId: filmId,
      title: title,
      director: director,
      writer: writer,
      year: year,
      overview: overview,
      rating: rating,
      dateWatched: dateWatched
    }

    this.saved.emit(filmEntry);
  }

  selectFilm(film: FilmSearchResult): void {
    this.selectedFilm = film;
    console.log(this.selectedFilm);
  }

  openCreateModal(): void {
    this.showCreateModal = true;
  }

  closeCreateModal(): void {
    this.showCreateModal = false;
  }

  onSearchChange(term: string): void {
    this.searchTerms.next(term);
    console.log(this.searchTerms);
  }

  ngOnInit(): void {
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

        return this.profileService.getPopularMovies(term.trim()).pipe(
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
    })
  }

}
