import { Injectable } from '@angular/core';
import { StoredData } from '../services/stored-data';

@Injectable({
  providedIn: 'root',
})
export class FavList {

  constructor(private sd: StoredData) {
    this.getFavList();
  }
  
  favMovieList : any = [];

  // Get the stored object and add to a local / temp version of that object.
  async getFavList(){

    const data = await this.sd.get("favMovieList");
    this.favMovieList = JSON.parse(data || "[]");

   // this.favMovieList = JSON.parse(await this.sd.get("favMovieList"));
 
    
  }

  // Logic for if the movie exists in the list or not. Add or remove from local array here.
  toggleFavList(movieInfo : any){
    console.log(movieInfo.id);

    const favMovieInfo = {
      id: movieInfo.id,
      title: movieInfo.title,
      posterPath: movieInfo.posterPath
    };
  
    const index = this.favMovieList.findIndex((m: any) => m.id === movieInfo.id);
    if (index === -1) {
      console.log("Not found, adding to favorites");
      this.favMovieList.push(favMovieInfo);
    } else {
      console.log("Found, removing from favorites");
      this.favMovieList.splice(index, 1);
    }
  
    // Save the updated list to storage
    this.setFavList();
  }

  // Save again.
  async setFavList(){
    await this.sd.set("favMovieList", this.favMovieList);
  }





}
