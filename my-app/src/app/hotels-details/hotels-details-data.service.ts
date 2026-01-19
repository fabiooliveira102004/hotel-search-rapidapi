import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { AppDataService } from '../app-data.service';
import { ActivatedRoute } from '@angular/router';
@Injectable({
  providedIn: 'root'
})
export class HotelsDetailsDataService {
  detail:any;
  facilities:any;
  constructor(private http: HttpClient, private appDataService:AppDataService, private router:ActivatedRoute) { }

  getDetails() {
    this.appDataService.getDetails(this.router.snapshot.params['hotel_id'])
    .subscribe(response => this.detail = response)
}

getFacilities() {
  this.appDataService.getDetails(this.router.snapshot.params['hotel_id'])
  .subscribe(response => this.facilities = response)
}

getReviews() {
  this.appDataService.getReviews(this.router.snapshot.params['hotel_id'])
  .subscribe(response => this.facilities = response)
}

getPhotos() {
  this.appDataService.getPhotos(this.router.snapshot.params['hotel_id'])
  .subscribe(response => this.facilities = response)
}
}
