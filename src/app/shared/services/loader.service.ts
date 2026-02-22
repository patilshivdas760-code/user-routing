import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoaderService {

  constructor() { }

  loadingStatus: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false)

}
