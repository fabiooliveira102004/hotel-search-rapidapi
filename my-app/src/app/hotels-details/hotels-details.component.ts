import { Component, OnInit } from '@angular/core';
//import { HotelsDataService } from './hotels-data.service';
import { ActivatedRoute } from '@angular/router';
import { AppDataService } from '../app-data.service';
@Component({
  selector: 'app-hotels-details',
  templateUrl: './hotels-details.component.html',
  styleUrls: ['./hotels-details.component.css']
})
export class HotelsDetailsComponent implements OnInit {
  title = 'Calhus';
  id: any=[];
  fake_hotel_image: any=[0];
  data: any;
  location: any;
  details: any;
  facilities: any;
  reviews: any;
  photos: any;

  totalHotels() {
    return this.id.length;
  }

  constructor(private appDataService: AppDataService, private router: ActivatedRoute) {}

  ngOnInit(): void {
   this.getHotels();
    setTimeout(() => {
      this.getDetails();
    }, 1200);
    setTimeout(() => {
      this.getPhotos();
    }, 1500);
    setTimeout(() => {
      this.getFacilities();
      this.getReviews();
    }, 1500);
  }

  getHotels() {
    this.appDataService.getHotels().subscribe(
      response => {
      let auxList: any = response;
      this.id = auxList.result;
    });
  }


  getDetails(){
    this.appDataService.getDetails(this.router.snapshot.params['hotel_id']).subscribe(
      response => {
      this.details = response;
    });
  }

  getFacilities(){
    this.appDataService.getFacilities(this.router.snapshot.params['hotel_id']).subscribe(
      response => {
       

        this.facilities = response;
    });
  }

  getPhotos(){
    this.appDataService.getPhotos(this.router.snapshot.params['hotel_id']).subscribe(
      response => {

        this.photos = response;
    });
  }
  getReviews(){
    this.appDataService.getReviews(this.router.snapshot.params['hotel_id']).subscribe(
      response => {
        let aux: any = response
       this.reviews = aux.result;
    });
  }

  onClickDetails(){
    let x = document.querySelector("#details");
    if (x){
        x.scrollIntoView();
    }
}
onClickReviews(){
  let x = document.querySelector("#reviews");
  if (x){
      x.scrollIntoView();
  }
}

onClickPhotos(){
  let x = document.querySelector("#photos");
  if (x){
      x.scrollIntoView();
  }
}

onClickFacilities(){
  let x = document.querySelector("#facilities");
  if (x){
      x.scrollIntoView();
  }
}

getLink(){
  this.appDataService.getDetails(this.router.snapshot.params['hotel_id']).subscribe(
    response => {
    this.details = response;
  });
}

}
