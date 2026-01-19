import { Component, OnInit } from '@angular/core';
import { AppDataService } from '../app-data.service';
import { SearchHotelDataService } from './search-hotel-data.service';

@Component({
  selector: 'app-search-hotel',
  templateUrl: './search-hotel.component.html',
  styleUrls: ['./search-hotel.component.css']
})

export class SearchHotelComponent implements OnInit {

    checkin_date: string="2023-09-27";
    dest_type: string="city";
    units: string="metric";
    checkout_date: string='2023-09-28';
    adults_number: number=1;
    order_by: string='popularity';
    dest_id: number=20014181;
    currency: string='USD';
    locale: string='en-gb';
    room_number: number=1;
    children_number: number=1;
    
    name: string="Los Angeles";
    city:any;
    hotels: any;
    

  constructor(private SearchHotelDataService: SearchHotelDataService) {}
    ngOnInit():void {
    this.searchCity()
    this.searchHotels()
    this.onClick()
    }

    searchCity(){
      this.SearchHotelDataService.searchLocation(this.name, this.locale).subscribe((response) => {
        this.city = response;

        this.dest_id = this.city[0].dest_id;
      })
    }

    searchHotels(){
      this.SearchHotelDataService.searchHotels(this.checkin_date, this.dest_type, this.units, this.checkout_date, this.adults_number,this.order_by, this.dest_id, this.currency, this.locale, this.room_number, this.children_number). subscribe((response) => {
        let aux:any = response;
        this.hotels = aux.result

      
      })
    }

    getData(){
      this.searchCity();
      this.searchHotels();
    }

    onClick(){
      let x = document.querySelector("#foobar");
      if (x){
          x.scrollIntoView();
      }
  }


  
   
  
}


