import { Component, OnInit } from '@angular/core';
import { AppDataService } from './app-data.service';
import { faCoffee } from '@fortawesome/free-solid-svg-icons';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit{
  title = 'Calhus';
  hotels: any=[];
  fake_hotel_image: any=[];
  data: any={};
  location: any={};
  details: any={};

  totalHotels() {
    return this.hotels.length;
  }

  constructor(private appDataService: AppDataService) {}

  ngOnInit(): void {
    // this.getHotels();
   // this.getDetails();
  }

  // getHotels() {
  //   this.appDataService.getHotels().subscribe(
  //     response => {
  //     let auxList: any = response;
  //     this.hotels = auxList.result;
  //   });
  // }

  /*getDetails(){
    this.appDataService.getDetails(1).subscribe(
      response => {
      this.data = response;
    });
  }

  getLocation(){
    this.appDataService.getLocation().subscribe(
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
