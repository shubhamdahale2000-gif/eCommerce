import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Products } from './products';
import { of } from 'rxjs';
import { Common } from '../../services/common';

const mockProducts = [
  {
    id: 1,
    title: 'Test Product',
    description: 'This is the product',
    category: 'beauty',
    price: 10,
    rating: 4.5,
    stock: 5,
    availabilityStatus: 'Low Stock',
    thumbnail: 'test.jpg'
  }
];

describe('Products', () => {
  let component: Products;
  let fixture: ComponentFixture<Products>;
  let productServiceSpy: jasmine.SpyObj<Common>;

  beforeEach(async () => {
    productServiceSpy = jasmine.createSpyObj('Common', ['getProducts']);

    await TestBed.configureTestingModule({
      imports: [Products],
      providers: [
        { provide: Common, useValue: productServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Products);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load products on init', () => {
    productServiceSpy.getProducts.and.returnValue(
      of({ products: mockProducts })
    );

    fixture.detectChanges();

    expect(component.products().length).toBe(1);
    expect(component.products()[0].title).toBe('Test Product');
  });
});
