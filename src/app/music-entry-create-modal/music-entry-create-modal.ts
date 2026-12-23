import { ChangeDetectorRef, Component, Input } from '@angular/core';
import { ProfileService } from '../services/profile-service';

@Component({
  imports: [],
  selector: 'app-music-entry-create-modal',
  styleUrl: './music-entry-create-modal.css',
  templateUrl: './music-entry-create-modal.html',
})
export class MusicEntryCreateModal {
  @Input()
  section!: string;

  constructor(private profileService: ProfileService,
    private cdr: ChangeDetectorRef
  ) {}
}
