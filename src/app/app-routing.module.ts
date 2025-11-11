import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LandingPageComponent } from './landing-page/landing-page.component';
import { AllcarsComponent } from './allcars/allcars.component';
import { HeadingPageComponent } from './heading-page/heading-page.component';
import { PopularRentalDealsComponent } from './popular-rental-deals/popular-rental-deals.component';
import { HowItWorkComponent } from './how-it-work/how-it-work.component';
import { WHYCHOOSEUSComponent } from './why-choose-us/why-choose-us.component';
import { WhatPeopleSayComponent } from './what-people-say/what-people-say.component';
import { DownloadAppComponent } from './download-app/download-app.component';
import { CarDetailsComponent } from './car-details/car-details.component';

const routes: Routes = [
  {path: '', redirectTo: '/landing', pathMatch: 'full'},
  {path: 'landing',component: LandingPageComponent,title:'Landing Page'},
  {path: 'heading',component:HeadingPageComponent,title:'Heading Page',
    children:[
      {path:'become-renter', component:AllcarsComponent,title:'Become a renter'},
      {path:'rental-deals', component:LandingPageComponent,title:'Rental Deals'},
      {path:'how-work', component:LandingPageComponent,title:'How it work'},
      {path:'why-us', component:LandingPageComponent,title:'Why us'},
    ]},
  {path:'popular-deals', component:PopularRentalDealsComponent,title:'Popular Deals'},
  {path: 'how-it-work',component:HowItWorkComponent,title:'How it work'},
  {path: 'why-us',component:WHYCHOOSEUSComponent,title:'Why Choose Us'},
  {path: 'what-pp-say',component:WhatPeopleSayComponent,title:'What peole say?'},
  {path: 'download-app',component:DownloadAppComponent,title:'Download app'},
  {path: 'allcars',component:AllcarsComponent,title:'All Cars'},
  {path: 'car-details/:id',component:CarDetailsComponent,title:'Car Details'},
  {path: '**', redirectTo: '/landing'}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
