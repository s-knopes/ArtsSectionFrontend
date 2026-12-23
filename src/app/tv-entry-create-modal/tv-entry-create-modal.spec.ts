import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TvEntryCreateModal } from './tv-entry-create-modal';

describe('TvEntryCreateModal', () => {
  let component: TvEntryCreateModal;
  let fixture: ComponentFixture<TvEntryCreateModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TvEntryCreateModal]
    })
      .compileComponents();

    fixture = TestBed.createComponent(TvEntryCreateModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
