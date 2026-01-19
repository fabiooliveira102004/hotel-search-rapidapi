import { NgModule } from '@angular/core';
import { RapidapiComponent } from './rapidapi/rapidapi.component';
import { RouterModule, Routes } from '@angular/router';
import { HotelsDetailsComponent } from './hotels-details/hotels-details.component';
import { SearchHotelComponent } from './search-hotel/search-hotel.component';

//import { HotelsDataService } from './hotels-details/hotels-data.service';

const routes: Routes = [
  { path: '',redirectTo: '/search-hotel', pathMatch: 'full' }, 
  { path: 'rapidapi', component: RapidapiComponent },
  { path: 'hotels-details/:hotel_id', component: HotelsDetailsComponent },
  { path: 'search-hotel', component: SearchHotelComponent }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
