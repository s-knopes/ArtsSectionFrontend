import { Component, Input } from '@angular/core';
import { ProfileDto } from '../models/profileDto';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  @Input()
  profile: ProfileDto | undefined;
}
