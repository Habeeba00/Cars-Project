import { Component } from '@angular/core';
import { Car } from '../car';
import { CarsDataService } from '../cars-data.service';

@Component({
  selector: 'app-allcars',
  templateUrl: './allcars.component.html',
  styleUrls: ['./allcars.component.css']
})
export class AllcarsComponent {
Cars:Car[]=[];
  carImages: string[] = [
    '../../assets/images/image 12.png',
    '../../assets/images/Audi 1.png',
    '../../assets/images/image 13.png',
    '../../assets/images/image 11.png',
  ]
constructor(private CarsDataService:CarsDataService){


this.getCars();

}

getCars(){
  this.CarsDataService.getCars().subscribe((res) => {
      console.log(res);
      this.Cars = res;
    });
}

  getCarImage(index: number): string {
    return this.carImages[index % this.carImages.length];
  }
}


