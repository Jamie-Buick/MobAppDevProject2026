import { Injectable } from '@angular/core';
import { CapacitorHttp, HttpOptions } from '@capacitor/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class MyHttp {
  
  // API key for the movie 
  public key = environment.apiKey;

  // Http get request using capacitor.
  async get(options : HttpOptions){
    return await CapacitorHttp.get(options);
  }
}