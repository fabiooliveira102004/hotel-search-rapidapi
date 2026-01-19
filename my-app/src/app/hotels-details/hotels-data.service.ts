/*import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';


@Injectable({
  providedIn: 'root'
})
export class HotelsDataService {
  

  constructor(private http: HttpClient) { }

  getHotels() {
    let url: string = 'https://booking-com.p.rapidapi.com/v1/hotels/search';
    let params = new HttpParams({
      fromObject: {
        checkin_date: '2023-09-27',
        dest_type: 'city',
        units: 'metric',

        
        checkout_date: '2023-09-28',
        adults_number: '2',
        order_by: 'popularity',
        dest_id: '-553173',
        filter_by_currency: 'AED',
        locale: 'en-gb',
        room_number: '1',
        children_number: '2',
        children_ages: '5,0',
        categories_filter_ids: 'class::2,class::4,free_cancellation::1',
        page_number: '0',
        include_adjacency: 'true',
      },
    });
    return this.http.get(url, { params: params, headers: this.headers });
  }



getDetails(hotel_id: number) {
  let url: string='https://booking-com.p.rapidapi.com/v2/hotels/details';
  let params = new HttpParams({
    fromObject: {
      hotel_id: hotel_id,
      currency: 'AED',
      locale: 'en-gb',
      checkout_date: '2023-09-28',
      checkin_date: '2023-09-27'
    },
});
return this.http.get(url, { params: params, headers: this.headers });
}
}*/
