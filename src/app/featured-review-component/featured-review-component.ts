import { Component, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-featured-review-component',
  styleUrl: './featured-review-component.css',
  templateUrl: './featured-review-component.html',
})
export class FeaturedReviewComponent {
  @Input()
  reviewType: string | undefined;
}
