import { ChangeDetectorRef, Component, Input } from '@angular/core';
import { ProfileService } from '../services/profile-service';

@Component({
  imports: [],
  selector: 'app-literature-entry-create-modal',
  styleUrl: './literature-entry-create-modal.css',
  templateUrl: './literature-entry-create-modal.html',
})
export class LiteratureEntryCreateModal {
  @Input()
  section!: string;

  constructor(private profileService: ProfileService,
    private cdr: ChangeDetectorRef
  ) {}
}
