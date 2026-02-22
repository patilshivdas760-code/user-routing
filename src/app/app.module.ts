import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { UserDashboardComponent } from './shared/component/user-dashboard/user-dashboard.component';
import { UserFormComponent } from './shared/component/user-form/user-form.component';
import { UserCardComponent } from './shared/component/user-card/user-card.component';
import { UserSingleCardComponent } from './shared/component/user-single-card/user-single-card.component';
import { PageNotFoundComponent } from './shared/component/page-not-found/page-not-found.component';
import { NavbarComponent } from './shared/component/navbar/navbar.component';
import { HTTP_INTERCEPTORS, HttpClientModule } from "@angular/common/http";
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { MatSnackBarModule } from "@angular/material/snack-bar";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { MatDialogModule } from "@angular/material/dialog";
import { ConfirmComponent } from './shared/component/confirm/confirm.component';
import { LoaderInterceptor } from './loader.interceptor';

import './firebase-init';

@NgModule({
  declarations: [
    AppComponent,
    UserDashboardComponent,
    UserFormComponent,
    UserCardComponent,
    UserSingleCardComponent,
    PageNotFoundComponent,
    NavbarComponent,
    ConfirmComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    HttpClientModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatProgressSpinnerModule,
    MatDialogModule
  ],
  providers: [{
    provide: HTTP_INTERCEPTORS,
    multi: true,
    useClass: LoaderInterceptor,
  }],
  bootstrap: [AppComponent]
})
export class AppModule { }
