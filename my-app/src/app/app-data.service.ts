import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class AppDataService {
  private headers = new HttpHeaders({
    'X-RapidAPI-Key': '7f5be02ed6msh1d5431510941517p161c85jsn393a4f1bc090',
    'X-RapidAPI-Host': 'booking-com.p.rapidapi.com',
  });


  constructor(private http: HttpClient) {}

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

  getDetails(hotel_id:number) {
    let url: string='https://booking-com.p.rapidapi.com/v1/hotels/data';
    let params = new HttpParams({
      fromObject: {
        hotel_id: hotel_id,
        locale: 'en-gb'
      },
  });
  return this.http.get(url, { params: params, headers: this.headers });
}

getFacilities(hotel_id:number) {
  let url: string='https://booking-com.p.rapidapi.com/v1/hotels/facilities';
  let params = new HttpParams({
    fromObject: {
      hotel_id: hotel_id,
      locale: 'en-gb'
    },
});
return this.http.get(url, { params: params, headers: this.headers });
}

getPhotos(hotel_id:number) {
  let url: string='https://booking-com.p.rapidapi.com/v1/hotels/photos';
  let params = new HttpParams({
    fromObject: {
      hotel_id: hotel_id,
      locale: 'en-gb'
    },
});
return this.http.get(url, { params: params, headers: this.headers });
}

getReviews(hotel_id:number) {
  let url: string='https://booking-com.p.rapidapi.com/v1/hotels/reviews';
  let params = new HttpParams({
    fromObject: {
    sort_type: 'SORT_MOST_RELEVANT',
    hotel_id: hotel_id,
    locale: 'en-gb',
    language_filter: 'en-gb'

    },
});
return this.http.get(url, { params: params, headers: this.headers });
}

//https://booking-com.p.rapidapi.com/v2/hotels/details
/*getLocation() {
  let url: string='https://booking-com.p.rapidapi.com/v1/hotels/data';
  let params = new HttpParams({
    fromObject: {
      hotel_id: '1377073',
      locale: 'en-gb'
    },
});
return this.http.get(url, { params: params, headers: this.headers });
}

getDetails(hotel_id:number) {
  let url : string = 'https://booking-com.p.rapidapi.com/v1/hotels/data';
    let params = new HttpParams({
      fromObject : {
        hotel_id: hotel_id, 
        locale: 'en-gb'
      }
    });
    return this.http.get(url, {params: params, headers:this.headers});
}
*/
}
