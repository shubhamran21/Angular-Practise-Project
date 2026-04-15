import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  // api calling
  constructor(private http: HttpClient) {
    console.log('Product Service');
  }

  getProductList() {
    return this.http.get('https://dummyjson.com/products');
  }
  // services code example:
  getProductData() {
    return [
      { name: 'mobile', price: 1000, brand: 'samsung' },
      { name: 'laptop', price: 2000, brand: 'dell' },
      { name: 'watch', price: 500, brand: 'apple' },
    ];
  }
}
