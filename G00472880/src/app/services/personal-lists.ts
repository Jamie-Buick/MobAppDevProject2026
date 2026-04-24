import { Injectable } from '@angular/core';
import { StoredData } from './stored-data';
import { list } from 'ionicons/icons';

@Injectable({
  providedIn: 'root',
})
export class PersonalLists {

  constructor(private sd: StoredData) {
    this.init();
    //this.favMovieList = this.getFavList(); 
  }
  
  favMovieList : any ;
  watchLaterList : any;

  async init() {
    this.favMovieList = await this.getFavList() || [];
    this.watchLaterList = await this.getWatchLaterList() || [];
  }

  // Get the stored object and add to a local / temp version of that object.
  async getFavList(){
    const favMovieList = await this.sd.get("favMovieList");

    return favMovieList;
  }

  async getWatchLaterList(){
    const WatchList = await this.sd.get("watchLaterList");

    return WatchList;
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

  checkWatchLaterList(id : string) : boolean{

    const parsedID = JSON.parse(id); // Need to get a number
    const index = this.watchLaterList.findIndex((m: any) => m.id == parsedID.id);
   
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
  toggleList(listName : string, id : string, title: string, poster: string){
    //console.log(movieInfo.id);

    const movieInfo = {
      id: id,
      title: title,
      posterPath: poster
    };

    const targetList = listName === "favMovieList" ? this.favMovieList : this.watchLaterList;
  
    const index = targetList.findIndex((m: any) => m.id === movieInfo.id);
    if (index === -1) {

      if (listName === "favMovieList") {
        //console.log("Not found, adding to favorites");
        this.favMovieList.push(movieInfo);
        this.setFavList(listName, this.favMovieList);
      }else if((listName === "watchLaterList")){
        this.watchLaterList.push(movieInfo);
        this.setFavList(listName, this.watchLaterList);
      }
     
    } else {

      if (listName === "favMovieList") {
        //console.log("Not found, adding to favorites");
        this.favMovieList.splice(index, 1);
        this.setFavList(listName, this.favMovieList);
        
      }else if((listName === "watchLaterList")){
        this.watchLaterList.splice(index,1);
        this.setFavList(listName, this.watchLaterList);
      }
    
    }
  
    // Save the updated list to storage
  
    
  }

  // Save again.
  async setFavList(listName : string, listObj : any){
    await this.sd.set(listName, listObj);
  }

}
