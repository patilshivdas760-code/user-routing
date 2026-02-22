import { Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { IUser } from '../../model/data';
import { Router, ActivatedRoute } from '@angular/router';
import { SweetService } from '../../services/sweet.service';

import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent implements OnInit {

  isInEditMode: boolean = false;
  userForm!: FormGroup;
  step: number = 1;
  userId!: string | null;

  selectedFile!: File;
  imageUrl!: string;
  imagePreview!: string;

  constructor(
    private _service: UserService,
    private _router: Router,
    private _route: ActivatedRoute,
    private _sweet: SweetService
  ) { }

  ngOnInit(): void {

    this.createForm();

    this.userId = this._route.snapshot.paramMap.get('id');

    if (this.userId) {
      this.isInEditMode = true;
      this.loadUserForEdit(this.userId);
    }
  }

  createForm() {
    this.userForm = new FormGroup({
      userName: new FormControl(null, Validators.required),
      userRole: new FormControl(null, Validators.required),
      profileDescription: new FormControl(null, Validators.required),
      experienceYears: new FormControl(null, Validators.required),

      skills: new FormArray([
        new FormControl(null, Validators.required)
      ]),

      address: new FormGroup({
        current: new FormGroup({
          city: new FormControl(null, Validators.required),
          state: new FormControl(null, Validators.required),
          country: new FormControl(null, Validators.required),
          zipcode: new FormControl(null, Validators.required),
        }),
        permanent: new FormGroup({
          city: new FormControl(null, Validators.required),
          state: new FormControl(null, Validators.required),
          country: new FormControl(null, Validators.required),
          zipcode: new FormControl(null, Validators.required),
        })
      })
    });
  }

  get skills(): FormArray {
    return this.userForm.get('skills') as FormArray;
  }

  addSkill() {
    if (this.skills.length < 5) {
      this.skills.push(new FormControl(null, Validators.required)); 
    }
  }

  nextStep() {
    this.step++;
  }

  onFileSelected(event: any) {

    this.selectedFile = event.target.files[0];

    const reader = new FileReader();
    reader.onload = () => {
      this.imagePreview = reader.result as string;
    };
    reader.readAsDataURL(this.selectedFile);
  }

  async uploadImage(): Promise<string> {

    const storage = getStorage();

    const filePath = `profileImages/${Date.now()}_${this.selectedFile.name}`;
    const storageRef = ref(storage, filePath);

    await uploadBytes(storageRef, this.selectedFile);

    return await getDownloadURL(storageRef);
  }

  async submitForm() {

    if (this.userForm.valid && !this.isInEditMode) {

      if (this.selectedFile) {
        this.imageUrl = await this.uploadImage();
      }

      const createObj: IUser = {
        ...this.userForm.value,
        profileImage: this.imageUrl
      };

      this._service.onAdd(createObj).subscribe(() => {
        this._sweet.success('Added Successfully');
        this._router.navigate(['']);
      });

    } else {
      this.userForm.markAllAsTouched();
      this._sweet.fail();
    }
  }

  async onUpdate() {

    if (this.userForm.valid && this.userId) {

      if (this.selectedFile) {
        this.imageUrl = await this.uploadImage();
      }

      const updateObj: IUser = {
        ...this.userForm.value,
        profileImage: this.imageUrl ? this.imageUrl : this.userForm.value.profileImage
      };

      this._service.updateUser(this.userId, updateObj).subscribe(() => {
        this._sweet.success('Updated Successfully');
        this._router.navigate(['']);
      });

    } else {
      this.userForm.markAllAsTouched();
      this._sweet.fail();
    }
  }

  loadUserForEdit(id: string) {

    this._service.getUserById(id).subscribe(user => {

      if (!user) return;

      this.userForm.patchValue({
        userName: user.userName,
        userRole: user.userRole,
        profileDescription: user.profileDescription,
        experienceYears: user.experienceYears,
        address: user.address
      });

      this.imageUrl = user.profileImage;
      this.imagePreview = user.profileImage;

      this.skills.clear();

      user.skills?.forEach(skill => {
        this.skills.push(new FormControl(skill, Validators.required));
      });
    });
  }
}
