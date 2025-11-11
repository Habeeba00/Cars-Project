import { CarsDataService } from './../cars-data.service';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
CarsDataService
ActivatedRoute
@Component({
  selector: 'app-car-details',
  templateUrl: './car-details.component.html',
  styleUrls: ['./car-details.component.css']
})
export class CarDetailsComponent implements OnInit{
  carId:number=0;
  carDetails :any;

    constructor(
      private ActivatedRoute:ActivatedRoute,
      private CarsDataService:CarsDataService)
      {
      this.carId=ActivatedRoute.snapshot.params['id']
      }

    ngOnInit(): void {
      this.getCarDetails();
    }


    getCarDetails(){
      this.CarsDataService.getCarById(this.carId).subscribe({
        next:(res)=>{
        // console.log(res)
        this.carDetails=res;
        }
      })
    }


}
