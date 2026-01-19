import { Component } from '@angular/core';
import { RapidapiDataService } from './rapidapi-data.service';
import { AppDataService } from '../app-data.service';
import { SearchHotelComponent } from '../search-hotel/search-hotel.component';
import { response } from 'express';
@Component({
  selector: 'app-rapidapi',
  templateUrl: './rapidapi.component.html',
  styleUrls: ['./rapidapi.component.css']
})
export class RapidapiComponent {
  title = 'Calhus';
  hotels: any=[];
  fake_hotel_image: any=[];
  data: any;
  details: any;
  search: any;


  totalHotels() {
    return this.hotels.length;
  }

  constructor(private appDataService:AppDataService, private searchHotelComponent: SearchHotelComponent ) {}

  ngOnInit(): void {
    this.getHotels();
    //this.getSearch();
    /*this.getData();
    this.getLocation();
    this.getDetails();*/
  }

  getHotels() {
    this.appDataService.getHotels().subscribe(
      response => {
      let auxList: any = response;
      this.hotels = auxList.result;
    });
  }

 /*getSearch() {
    this.searchHotelComponent.getData().subscribe(
      response => {
        this.search = response;
      });
  }*/

  /*getData(){
    this.appDataService.getData().subscribe(
      response => {
      this.data = response;
    });
  }

  getLocation(){
    this.appDataService. getLocation().subscribe(
      response => {
      this.location = response;
    });
  }

  getDetails(){
    this.appDataService.getDetails(1676161).subscribe(
      response => {
      this.details = response;
    });
  }*/

}
