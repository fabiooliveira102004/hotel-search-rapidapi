import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SearchHotelDataService {
  private headers: HttpHeaders;

  constructor(private http: HttpClient) {
    this.headers = new HttpHeaders({
      'X-RapidAPI-Key': '7f5be02ed6msh1d5431510941517p161c85jsn393a4f1bc090',
      'X-RapidAPI-Host': 'booking-com.p.rapidapi.com',
    });
  }

  searchHotels(checkin_date: string, dest_type: string, units: string, checkout_date: string, adults_number: number, order_by: string, dest_id: number, currency: string, locale: string, room_number: number, children_number:number): Observable<any> {
    const params = new HttpParams()
    .set('checkin_date', checkin_date)
    .set('dest_type', dest_type)
    .set('units', units)
    .set('checkout_date', checkout_date)
    .set('adults_number', adults_number)
    .set('order_by', order_by)
    .set('dest_id', dest_id)
    .set('filter_by_currency', currency)
    .set('locale', locale)
    .set('room_number', room_number)
    .set('children_number', children_number);

    return this.http.get('https://booking-com.p.rapidapi.com/v1/hotels/search',
    {
      headers: this.headers,
      params: params,
    }
    );
   }

  searchLocation(name: string, locale:string):Observable<any> {
    const params = new HttpParams().set('name', name).set('locale', locale);
    return this.http.get('https://booking-com.p.rapidapi.com/v1/hotels/locations', {headers:this.headers, params: params,});
  }

}
