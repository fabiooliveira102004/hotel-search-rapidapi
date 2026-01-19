import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { RapidapiComponent } from './rapidapi/rapidapi.component';
import { HotelsDetailsComponent } from './hotels-details/hotels-details.component';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { SearchHotelComponent } from './search-hotel/search-hotel.component';
import { RouterModule } from '@angular/router';



@NgModule({
  declarations: [
    AppComponent,
    RapidapiComponent,
    HotelsDetailsComponent,
    SearchHotelComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,
    AppRoutingModule
  ],
  providers: [HotelsDetailsComponent],
  bootstrap: [AppComponent]
})
export class AppModule { }
