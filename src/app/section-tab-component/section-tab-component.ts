import { NgForOf } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

export interface TabItem {
  id: string;
  label: string;
}

@Component({
  imports: [NgForOf],
  selector: 'app-section-tab-component',
  styleUrl: './section-tab-component.css',
  templateUrl: './section-tab-component.html',
})
export class SectionTabComponent {
  @Input()
  tabs: TabItem[] = [];

  @Input()
  selectedTab = '';

  @Output()
  selectedTabChange = new EventEmitter<string>();
  
  selectTab(tabId: string): void {
    this.selectedTabChange.emit(tabId);
  }
}
