import { Injectable } from '@angular/core';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root'
})
export class SweetService {

  constructor() { }

  success(title: string) {
    Swal.fire({
      title: title,
      icon: "success",
      draggable: true
    });
  }

  fail() {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Something went wrong!",
    });
  }

}
