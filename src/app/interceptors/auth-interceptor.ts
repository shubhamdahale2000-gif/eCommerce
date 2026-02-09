import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { tap, catchError, map } from 'rxjs/operators';
import { throwError } from 'rxjs';
import { Common } from '../services/common';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(Common);
  const router = inject(Router);

  const token = localStorage.getItem('token');

  const authReq = token
    ? req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      })
    : req;

  return next(authReq).pipe(
    // ✅ HANDLE SUCCESS (200–299)
    map(evt => { 
      if (evt instanceof HttpResponse && evt.status === 200) {
          return evt.clone({body: evt.body})
      }
      return evt;
    }),

    // ❌ HANDLE ERRORS
    catchError(err => {
      if (err.status === 401) {
        auth.logout();
        router.navigate(['/login']);
      }
      return throwError(() => err);
    })
  );
};
