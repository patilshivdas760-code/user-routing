import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { IUser } from '../../model/data';
import { MAT_DIALOG_DATA, MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ConfirmComponent } from '../confirm/confirm.component';
import { DialogRef } from '@angular/cdk/dialog';

@Component({
  selector: 'app-user-single-card',
  templateUrl: './user-single-card.component.html',
  styleUrls: ['./user-single-card.component.scss']
})
export class UserSingleCardComponent implements OnInit {

  userId!: string;
  userData!: IUser | undefined;

  constructor(
    private route: ActivatedRoute,
    private userService: UserService,
    private _matDailog: MatDialog,
    private _router: Router,
  ) { }

  ngOnInit(): void {

    this.userId = this.route.snapshot.paramMap.get('id')!;

    this.userService.getUserById(this.userId).subscribe({
      next: (user) => {
        this.userData = user;
        console.log('Single User Object:', this.userData);
      }
    });
  }

  onRemove(id: string) {

    let matConfig = new MatDialogConfig()
    matConfig.data = `Are You Sure You Want To Delete With Id ${id} `;
    matConfig.width = '400px',
      matConfig.disableClose = true
    let dailog = this._matDailog.open(ConfirmComponent, matConfig)
    dailog.afterClosed().subscribe((input: boolean) => {
      if (input) {

        this.userService.onRemove(id).subscribe(res => {
          this.userService.removeSub(id)
        })
      }
    })
  }

  onEdit(user: IUser) {
    this.userService.editSub(user)
  }

}
