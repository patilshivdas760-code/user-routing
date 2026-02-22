import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { finalize, Observable } from 'rxjs';
import { LoaderService } from './shared/services/loader.service';

@Injectable()
export class LoaderInterceptor implements HttpInterceptor {

  constructor(private _loader: LoaderService) { }

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    this._loader.loadingStatus.next(true);
    const reqClone = request.clone({
      setHeaders: {
        'auth': "JWT TOKEN"
      }
    })
    return next.handle(reqClone).pipe(
      finalize(() => {
        this._loader.loadingStatus.next(false)
      })
    )
  }
}
