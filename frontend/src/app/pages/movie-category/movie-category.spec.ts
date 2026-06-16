import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovieCategory } from './movie-category';

describe('MovieCategory', () => {
  let component: MovieCategory;
  let fixture: ComponentFixture<MovieCategory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MovieCategory]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovieCategory);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
