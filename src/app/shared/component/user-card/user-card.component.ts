import { Component, Input, OnInit } from '@angular/core';
import { IUser } from '../../model/data';

@Component({
  selector: 'app-user-card',
  templateUrl: './user-card.component.html',
  styleUrls: ['./user-card.component.scss']
})
export class UserCardComponent implements OnInit {

  @Input() userArr!: IUser[]

  constructor() { }

  ngOnInit(): void {
  }

}
