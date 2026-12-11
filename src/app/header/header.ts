import { DatePipe } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [DatePipe],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {

  now = new Date();

  ngOnInit(): void {
    setInterval(() => {
      this.now = new Date();
    });
  }

}
