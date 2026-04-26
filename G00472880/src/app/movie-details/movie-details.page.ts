import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonHeader, IonTitle, IonToolbar, IonButtons, IonButton, IonIcon, IonContent, IonText, IonCardHeader, IonCardTitle, IonCardContent, IonGrid, IonRow, IonCol } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { home, heart, eye, bookmarks, logoYoutube } from 'ionicons/icons';
import { MyHttp } from '../services/http';
import { StoredData } from '../services/stored-data';
import { HttpOptions } from '@capacitor/core';
import { PersonalLists } from '../services/personal-lists';


@Component({
  selector: 'app-movie-details',
  templateUrl: './movie-details.page.html',
  styleUrls: ['./movie-details.page.scss'],
  standalone: true,
  imports: [IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButtons, IonButton, IonIcon, RouterLink, IonContent, IonText, IonCardHeader, IonCardTitle, IonCardContent, IonGrid, IonRow, IonCol]
})
export class MovieDetailsPage  {

  constructor(private mhs:MyHttp, private sd: StoredData, private pl : PersonalLists ) {
    addIcons({  home, heart, eye, bookmarks, logoYoutube });
  }

  // Declaring and setting these variables as empty to stop errors with rendering before api returns anything.
  storedMovieID: any = {}; 
  movieInfo : any = {}; 
  overview : string = "";
  title : string = "";
  posterPath : string = "";
  id : string = "";
  youtubeLink : string = "";

  // Hold info on each cast and crew member
  cast: any;
  crew : any;

  isFavourite : boolean = false;
  isWatchLater : boolean = false;


  // Runs when the page is loaded
  async ionViewWillEnter() {

    // Intializing variables as empty to stop errors of missing info before api is called.
    this.overview = ""; 
    this.title = ""; 
    this.posterPath = "";
    this.youtubeLink = "";

    this.cast = [];
    this.crew = [];

    // Get the movie id from the storage as soon as page loaded.
    const savedID = await this.sd.get("selectedMovie");
    this.id = JSON.parse(savedID).id;
   
    //await this.getMovieID();
    await this.getMovieCredits(this.id);
    await this.getMovieDetails(this.id);
    await this.getMovieTrailer(this.id);

    this.isFavourite = this.pl.checkFavList(this.id);
    this.isWatchLater = this.pl.checkWatchLaterList(this.id);
    
 
  }

  
  async getMovieTrailer(id: string) {
    const options: HttpOptions = {
      url: `https://api.themoviedb.org/3/movie/${this.id}/videos?api_key=${this.mhs.key}`
    };
    
    let result = await this.mhs.get(options);
    // Find the first YouTube trailer
    const trailer = result.data.results.find(
      (v: any) => v.site === 'YouTube' && v.type === 'Trailer'
    );

    if (trailer) {
      console.log(result.data.results);
      let trailerKey = trailer.key;
      this.youtubeLink = `https://youtube.com/watch?v=${trailerKey}`

      console.log(trailerKey);
      console.log(this.youtubeLink);
    }

    //console.log(trailer);

  }

  
  async getMovieDetails(id: string) {
    const options: HttpOptions = {
      url: `https://api.themoviedb.org/3/movie/${this.id}?api_key=${this.mhs.key}`
    };

    let result = await this.mhs.get(options);
    
    this.title = result.data.title;
    this.overview = result.data.overview;
    this.posterPath = result.data.poster_path;

  }

  async getMovieCredits(id: string) {
    const options: HttpOptions = {
      url: `https://api.themoviedb.org/3/movie/${this.id}/credits?api_key=${this.mhs.key}`
    };

    let result = await this.mhs.get(options);
    this.cast = result.data.cast;
    this.crew = result.data.crew;
  }

  async savePersonID(id : string) {
    await this.sd.set("selectedPerson", id);
  }


  async favButtonClicked() {
    this.pl.toggleList("favMovieList", this.storedMovieID.id, this.title, this.posterPath );
  }

  async watchLaterButtonClicked() {
    this.pl.toggleList("watchLaterList", this.storedMovieID.id, this.title, this.posterPath );
  }

  

    

}
