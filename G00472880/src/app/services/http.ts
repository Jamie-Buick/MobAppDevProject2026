import { Injectable } from '@angular/core';
import { CapacitorHttp, HttpOptions } from '@capacitor/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class MyHttp {
  
public key = environment.apiKey;

async get(options : HttpOptions){
  return await CapacitorHttp.get(options);
}




}