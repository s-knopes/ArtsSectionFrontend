import { Component, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-reviews-section',
  styleUrl: './reviews-section.css',
  templateUrl: './reviews-section.html',
})
export class ReviewsSection {
  @Input()
  section!: string;

}
