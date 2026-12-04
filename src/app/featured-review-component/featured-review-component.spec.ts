import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FeaturedReviewComponent } from './featured-review-component';

describe('FeaturedReviewComponent', () => {
  let component: FeaturedReviewComponent;
  let fixture: ComponentFixture<FeaturedReviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeaturedReviewComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(FeaturedReviewComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
