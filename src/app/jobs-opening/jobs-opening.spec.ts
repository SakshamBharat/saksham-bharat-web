import { ComponentFixture, TestBed } from '@angular/core/testing';
import { JobsOpening } from './jobs-opening';

describe('JobsOpening', () => {
  let component: JobsOpening;
  let fixture: ComponentFixture<JobsOpening>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JobsOpening],
    }).compileComponents();

    fixture = TestBed.createComponent(JobsOpening);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
