import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';

@Injectable({
  providedIn: 'root',
})
export class StoredData {

  // Excutes when the page is started.
  constructor(private storage : Storage) {
    this.init(); // Called function to create the storage.
  }

  // Create local storage.
  async init(){
    const storage = await this.storage.create();
  }

  // Function to set a key value pair. Given a key and value.
  async set(key:string, value:any){
    await this.storage.set(key, value);
  }

  // Function to return the value given a key.
  async get(key:string){
    return await this.storage.get(key);
  }

}
