import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map,take } from 'rxjs/operators';
import { Car } from './car';

@Injectable({
  providedIn: 'root'
})
export class CarsDataService {

  constructor(private _httpClient:HttpClient) { }

  getCars():Observable<any>{
    return this._httpClient.get("https://myfakeapi.com/api/cars/").pipe(
    map((response: any) => response.cars.slice(0,4))
    );}

  getAllCars():Observable<any>{
    return this._httpClient.get("https://myfakeapi.com/api/cars/");
  }

  getCarById(id:number):Observable<any>{
    return this._httpClient.get(`https://myfakeapi.com/api/cars/${id}`);
  }

}
