import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { TripListing } from './trip-listing';

describe('TripListing', () => {
  let component: TripListing;
  let fixture: ComponentFixture<TripListing>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TripListing],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(TripListing);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders trips received asynchronously', async () => {
    fixture.detectChanges();
    const http = TestBed.inject(HttpTestingController);
    const request = http.expectOne('http://localhost:3000/api/trips');
    await fixture.whenStable();

    request.flush([
      {
        name: 'Gale Reef',
        resort: 'Emerald Bay',
        length: '4 nights',
        perPerson: '799.00',
        image: 'images/reef1.jpg',
        description: 'A reef trip',
      },
    ]);

    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('app-trip-card')?.textContent).toContain(
      'Gale Reef',
    );
    http.verify();
  });
});
