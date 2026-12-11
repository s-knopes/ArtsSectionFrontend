import { NgIf } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  imports: [NgIf],
  selector: 'app-reviews-section',
  styleUrl: './reviews-section.css',
  templateUrl: './reviews-section.html',
})
export class ReviewsSection {
  @Input()
  section!: string;

  showCreateModal = false;

  openCreateModal(): void {
    this.showCreateModal = true;
  }

  closeCreateModal(): void {
    this.showCreateModal = false;
  }

}
