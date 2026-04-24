import { Injectable } from '@angular/core';
import { StoredData } from '../services/stored-data';

@Injectable({
  providedIn: 'root',
})
export class FavList {

  constructor(private sd: StoredData) {
    this.init();
    //this.favMovieList = this.getFavList(); 
  }
  
  favMovieList : any ;

  async init() {
    this.favMovieList = await this.getFavList() || [];
  }

  // Get the stored object and add to a local / temp version of that object.
  async getFavList(){
    const favMovieList = await this.sd.get("favMovieList");

    return favMovieList;
  }

  // Need a function that just checks for the presence of a movie in the list.
  checkFavList(id : string) : boolean{

    const parsedID = JSON.parse(id); // Need to get a number
    const index = this.favMovieList.findIndex((m: any) => m.id == parsedID.id);
   
    if (index === -1) {

      // The selectedMovie ID doesn't exsit in the fav list.
      return false;
    } else {
      // The selectedMovie ID exists in the fav list.
      return true;
    } 
  } 


  // Only called if the the fav button is clicked.
  // Logic for if the movie exists in the list or not. Add or remove from local array here.
  toggleFavList(id : string, title: string, poster: string){
    //console.log(movieInfo.id);

    const favMovieInfo = {
      id: id,
      title: title,
      posterPath: poster
    };
  
    const index = this.favMovieList.findIndex((m: any) => m.id === favMovieInfo.id);
    if (index === -1) {
      //console.log("Not found, adding to favorites");
      this.favMovieList.push(favMovieInfo);
    } else {
      //console.log("Found, removing from favorites");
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
