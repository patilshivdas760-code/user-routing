import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserDashboardComponent } from './shared/component/user-dashboard/user-dashboard.component';
import { UserFormComponent } from './shared/component/user-form/user-form.component';
import { UserSingleCardComponent } from './shared/component/user-single-card/user-single-card.component';
import { PageNotFoundComponent } from './shared/component/page-not-found/page-not-found.component';

const routes: Routes = [
  {
    path: '',
    component: UserDashboardComponent
  },
  {
    path: 'home',
    component: UserDashboardComponent
  },
  {
    path: 'user/add',
    component: UserFormComponent
  },
  {
    path: 'user/:id',
    component: UserSingleCardComponent
  },
  {
    path: 'user/:id/update',
    component: UserFormComponent
  },
  {
    path: 'page-not-found',
    component: PageNotFoundComponent
  },
  {
    path: '**',
    redirectTo: 'page-not-found'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
