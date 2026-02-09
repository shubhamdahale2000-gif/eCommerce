import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { ToastrService } from 'ngx-toastr';
import { Products } from '../pages/products/products';
import { Product } from '../modal';

@Injectable({
  providedIn: 'root',
})
export class Common {
  private toastr = inject(ToastrService);
  baseUrl = 'https://dummyjson.com'
  isLoggedIn = signal<boolean>(false);
  constructor(private http: HttpClient) {
    this.restoreSession();
  }

  logIn(data: any): Observable<any> {
    data = {
      username: data.email,
      password: data.password,
      expiresInMins: 30
    }
    return this.http.post<any>(`${this.baseUrl}/auth/login`, data).pipe(
      tap(res => {
        localStorage.setItem('token', res.accessToken);
          localStorage.setItem(
          'expiresAt',
          (Date.now() + res.expiresIn * 1000).toString()
        );
        this.isLoggedIn.set(true);
        this.toastr.success('Logged in successfully')
      })
    )
  }

  logout() {
    localStorage.clear();
    this.isLoggedIn.set(false);
    this.toastr.info('Logged out');
  }

  restoreSession() {
    const token = localStorage.getItem('token');
    this.isLoggedIn.set(!!token);
  }

  getUsers() {
    return this.http.get(`${this.baseUrl}/users`)
  }

  getProducts() {
    return this.http.get<{products: Product[] }>(`${this.baseUrl}/products`);
  }

  // updateProduct(product: Product) {
  //   return this.http.patch<Product>(`${this.baseUrl}/products/${product.id}`, product);
  // }
}
