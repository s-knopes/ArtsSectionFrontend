export interface FilmEntryCreateDto {
    filmId: number;
    title: string;
    director: string;
    writer: string;
    year: number;
    overview: string;
    rating: number;
    dateWatched: string;
    posterPath: string;
}