import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user.service';
import { IUser } from '../../model/data';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { SweetService } from '../../services/sweet.service';

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.scss']
})
export class UserDashboardComponent implements OnInit {

  userArr: IUser[] = []

  constructor(private _service: UserService,
    private _router: Router,
    private _sweet: SweetService
  ) { }

  ngOnInit(): void {
    this.fetchAll()
    this.onRemove()
  }

  fetchAll() {
    this._service.fetchAll().subscribe(res => {
      this.userArr = res
      this._sweet.success(`Data Fetched SuccessFully`)
    })
  }

  onRemove() {
    this._service.removeObs.subscribe(res => {
      let value = this.userArr.findIndex(u => u.userId === res)
      if (value > -1) {
        this.userArr.splice(value, 1)
        this._router.navigate([''])
        this._sweet.success(`Removed SuccessFully`)
      }
    })
  }

}
