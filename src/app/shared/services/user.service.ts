import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, Subject } from 'rxjs';
import { environment } from 'src/environments/environment';
import { IUser } from '../model/data';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  BASE_URL: string = environment.BASE_URL;

  USERS_URL: string = `${this.BASE_URL}/users-main.json`;

  constructor(private _http: HttpClient) { }

  fetchAll(): Observable<IUser[]> {
    return this._http.get<any>(this.USERS_URL).pipe(
      map((obj: any) => {
        const userArr: IUser[] = [];

        for (const key in obj) {
          userArr.push({
            ...obj[key],
            userId: key
          });
        }

        return userArr;
      })
    );
  }

  private removeSub$: Subject<string> = new Subject<string>()

  removeObs: Observable<string> = this.removeSub$.asObservable()

  removeSub(id: string) {
    this.removeSub$.next(id)
  }

  private editSub$: Subject<IUser> = new Subject<IUser>()

  editObs: Observable<IUser> = this.editSub$.asObservable()

  editSub(user: IUser) {
    this.editSub$.next(user)
  }

  getUserById(id: string) {
    return this.fetchAll().pipe(
      map((users) => users.find(user => user.userId === id))
    );
  }

  onAdd(user: IUser): Observable<{ name: string }> {
    return this._http.post<any>(this.USERS_URL, user)
  }

  onRemove(id: string): Observable<IUser> {
    let URL = `${this.BASE_URL}/users-main/${id}.json`
    return this._http.delete<IUser>(URL)
  }
  updateUser(id: string, data: IUser) {
    let url = `${this.BASE_URL}/users-main/${id}.json`
    return this._http.put(url, data);
  }


}
