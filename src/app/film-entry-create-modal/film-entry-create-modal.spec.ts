import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FilmEntryCreateModal } from './film-entry-create-modal';

describe('FilmEntryCreateModal', () => {
  let component: FilmEntryCreateModal;
  let fixture: ComponentFixture<FilmEntryCreateModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FilmEntryCreateModal]
    })
      .compileComponents();

    fixture = TestBed.createComponent(FilmEntryCreateModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
