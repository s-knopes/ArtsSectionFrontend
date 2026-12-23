import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LiteratureEntryCreateModal } from './literature-entry-create-modal';

describe('LiteratureEntryCreateModal', () => {
  let component: LiteratureEntryCreateModal;
  let fixture: ComponentFixture<LiteratureEntryCreateModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LiteratureEntryCreateModal]
    })
      .compileComponents();

    fixture = TestBed.createComponent(LiteratureEntryCreateModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
