import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MusicEntryCreateModal } from './music-entry-create-modal';

describe('MusicEntryCreateModal', () => {
  let component: MusicEntryCreateModal;
  let fixture: ComponentFixture<MusicEntryCreateModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MusicEntryCreateModal]
    })
      .compileComponents();

    fixture = TestBed.createComponent(MusicEntryCreateModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
