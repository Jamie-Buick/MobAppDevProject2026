import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonHeader, IonTitle, IonToolbar, IonButtons, IonButton, IonIcon, IonContent, IonText, IonCardHeader, IonCardTitle, IonCardContent } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { home, heart, eye, bookmarks } from 'ionicons/icons';
import { MyHttp } from '../services/http';
import { StoredData } from '../services/stored-data';
import { HttpOptions } from '@capacitor/core';
import { PersonalLists } from '../services/personal-lists';


@Component({
  selector: 'app-movie-details',
  templateUrl: './movie-details.page.html',
  styleUrls: ['./movie-details.page.scss'],
  standalone: true,
  imports: [IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButtons, IonButton, IonIcon, RouterLink, IonContent, IonText, IonCardHeader, IonCardTitle, IonCardContent]
})
export class MovieDetailsPage  {

  constructor(private mhs:MyHttp, private sd: StoredData, private pl : PersonalLists ) {
    addIcons({  home, heart, eye, bookmarks });
    
   }

  storedMovieInfo : any = {}; // Setting this to empty object stopped errors with rendering before sd got movieInfo
  
  movieInfo : any = {};
  overview : string = "";
  title : string = "";
  posterPath : string = "";

  cast: any;
  crew : any;

  isFavourite : boolean = false;
  isWatchLater : boolean = false;


  async ionViewWillEnter() {

    this.overview = ""; 
    this.title = ""; 
    this.posterPath = "";


    this.cast = [];
    this.crew = [];

    const id = await this.sd.get("selectedMovie");
    
    await this.getMovieInfo();
    await this.getMovieCredits(id);
    await this.getMovieDetails(id);

    this.isFavourite = this.pl.checkFavList( id );
    this.isWatchLater = this.pl.checkWatchLaterList( id );
    
 
  }

 async getMovieInfo(){
    this.storedMovieInfo = JSON.parse(await this.sd.get("selectedMovie"));
  }

  
  async getMovieDetails(id: string) {
    const options: HttpOptions = {
      url: `https://api.themoviedb.org/3/movie/${this.storedMovieInfo.id}?api_key=${this.mhs.key}`
    };

    let result = await this.mhs.get(options);
    
    this.title = result.data.title;
    this.overview = result.data.overview;
    this.posterPath = result.data.poster_path;
    

    console.log(result.data);

  }

  async getMovieCredits(id: string) {
    const options: HttpOptions = {
      url: `https://api.themoviedb.org/3/movie/${this.storedMovieInfo.id}/credits?api_key=${this.mhs.key}`
    };

    let result = await this.mhs.get(options);
    this.cast = result.data.cast;
    this.crew = result.data.crew;
  }

  async savePersonID(id : string) {
    await this.sd.set("selectedPerson", id);
  }


  async favButtonClicked() {
    this.pl.toggleList("favMovieList", this.storedMovieInfo.id, this.title, this.posterPath );
  }

  async watchLaterButtonClicked() {
    this.pl.toggleList("watchLaterList", this.storedMovieInfo.id, this.title, this.posterPath );
  }

  

    

}
