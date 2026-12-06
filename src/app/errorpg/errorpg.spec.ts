import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Errorpg } from './errorpg';

describe('Errorpg', () => {
  let component: Errorpg;
  let fixture: ComponentFixture<Errorpg>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Errorpg],
    }).compileComponents();

    fixture = TestBed.createComponent(Errorpg);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show a 404 message and a link back home', () => {
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('h1')?.textContent).toContain('This page is undead.');
    expect(element.querySelector('.error-code')?.textContent).toContain('404');
    expect(element.querySelector('a[routerLink="/"]')?.textContent).toContain('Back to safety');
  });
});
