import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { CatalogComponent } from './catalog';

describe('CatalogComponent', () => {
  let component: CatalogComponent;
  let fixture: ComponentFixture<CatalogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CatalogComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(CatalogComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load products from the API', () => {
    const httpTesting = TestBed.inject(HttpTestingController);

    fixture.detectChanges();

    const request = httpTesting.expectOne('https://fakestoreapi.com/products');
    request.flush([
      { id: 1, title: 'Test product', price: 10, image: 'https://placehold.co/200x150' },
    ]);

    expect(component.loading).toBe(false);
    expect(component.products.length).toBe(1);
    expect(component.products[0].name).toBe('Test product');
    httpTesting.verify();
  });
});
