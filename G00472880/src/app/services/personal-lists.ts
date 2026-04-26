import { Injectable } from '@angular/core';
import { StoredData } from './stored-data';

@Injectable({
  providedIn: 'root',
})
export class PersonalLists {

   // Excutes when the page is started.
  constructor(private sd: StoredData) {
    this.init(); // Called function to create the storage.
  }
  
  // Initalise the lists as any.
  favMovieList : any ;
  watchLaterList : any;

  // Runs when the page is loaded. Initalises the lists with the stored data or as empty to avoid errors.
  async init() {
    this.favMovieList = await this.getFavList() || [];
    this.watchLaterList = await this.getWatchLaterList() || [];
  }

  // Get the stored object and add to a local / temp version of that object.
  async getFavList(){
    const favMovieList = await this.sd.get("favMovieList");
    return favMovieList;
  }

  // Get the stored object and add to a local / temp version of that object.
  async getWatchLaterList(){
    const WatchList = await this.sd.get("watchLaterList");
    return WatchList;
  }

  // Checks for the presence of a movie in the favourite list.
  checkFavList(id : string) : boolean{

    const parsedID = JSON.parse(id); // Need to id as a number and not a string
    const index = this.favMovieList.findIndex((m: any) => m.id == parsedID.id); // Get the index using findIndex of the ID within the stored list.
   
    if (index === -1) {
      // The selectedMovie ID doesn't exsit in the fav list. findIndex returns -1.
      return false;
    } else { 
      // The selectedMovie ID exists in the fav list.
      return true;
    } 
  } 

   // Checks for the presence of a movie in the watch later list.
  checkWatchLaterList(id : string) : boolean{

    const parsedID = JSON.parse(id); // Need to id as a number and not a string
    const index = this.watchLaterList.findIndex((m: any) => m.id == parsedID.id); // Get the index using findIndex of the ID within the stored list.
   
    if (index === -1) {
      // The selectedMovie ID doesn't exsit in the fav list. findIndex returns -1.
      return false;
    } else { 
      // The selectedMovie ID exists in the fav list.
      return true;
    } 
  } 


  // Only called if the the fav button is clicked.
  // Logic for if the movie exists in the list or not. Add or remove from local array here.
  toggleList(listName : string, id : string, title: string, poster: string){
 
    // Object of the required movie info
    const movieInfo = {
      id: id,
      title: title,
      posterPath: poster
    };

    // Which list to work on. Fav or watch later?
    const targetList = listName === "favMovieList" ? this.favMovieList : this.watchLaterList;
    const index = targetList.findIndex((m: any) => m.id === movieInfo.id);  // Get the index using findIndex of the ID within the stored list.
    
    if (index === -1) {

      // Add movie info to the correct local list and set that list to the memory.
      if (listName === "favMovieList") {
        this.favMovieList.push(movieInfo);
        this.setFavList(listName, this.favMovieList);
      }else if((listName === "watchLaterList")){
        this.watchLaterList.push(movieInfo);
        this.setFavList(listName, this.watchLaterList);
      }
     
    } else {

      // Remove movie info from correct local list and set that list to the memory
      if (listName === "favMovieList") {
        this.favMovieList.splice(index, 1);
        this.setFavList(listName, this.favMovieList);
        
      }else if((listName === "watchLaterList")){
        this.watchLaterList.splice(index,1);
        this.setFavList(listName, this.watchLaterList);
      }
    }    
  }


  // Save updated list.
  async setFavList(listName : string, listObj : any){
    await this.sd.set(listName, listObj);
  }

}
