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

  // Constructor - dependancy injection of the http service and the personlist and stored data services. 
  constructor(private mhs:MyHttp, private sd: StoredData, private pl : PersonalLists ) {
    addIcons({  home, heart, eye, bookmarks, logoYoutube }); // init required icons for this page.
  }

  // Declaring and setting these variables as empty to stop errors with rendering before api returns anything.
  movieInfo : any = {}; 
  overview : string = "";
  title : string = "";
  posterPath : string = "";
  id : string = "";
  youtubeLink : string = "";

  // Hold info on each cast and crew member
  cast: any;
  crew : any;

  // Is the movie currently within the fav or watch later lists.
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
    await this.getMovieCredits(this.id); // Get the movie credits
    await this.getMovieDetails(this.id); // Get the movie details
    await this.getMovieTrailer(this.id); // Get the movie trailer link
   
    // check if the movie is currently on the favourite or watch later lists.
    this.isFavourite = this.pl.checkFavList(this.id);
    this.isWatchLater = this.pl.checkWatchLaterList(this.id); 
  
  }

  // Function to get the link for the movie trailer
  async getMovieTrailer(id: string) {
    const options: HttpOptions = {
      url: `https://api.themoviedb.org/3/movie/${this.id}/videos?api_key=${this.mhs.key}`
    };
    
    let result = await this.mhs.get(options);
    // Find the first YouTube trailer
    const trailer = result.data.results.find(
      (v: any) => v.site === 'YouTube' && v.type === 'Trailer'
    );

    // if a trailer is found, build up the the youtube link using the trailer key from the api/
    if (trailer) {
      let trailerKey = trailer.key;
      this.youtubeLink = `https://youtube.com/watch?v=${trailerKey}`

    }

  }

  // Get movie details using the api, title, overview and poster path.
  async getMovieDetails(id: string) {
    const options: HttpOptions = {
      url: `https://api.themoviedb.org/3/movie/${this.id}?api_key=${this.mhs.key}`
    };

    let result = await this.mhs.get(options);
    
    this.title = result.data.title;
    this.overview = result.data.overview;
    this.posterPath = result.data.poster_path;

  }

  // Get movie credits such as all cast and crew involved in the movie.
  async getMovieCredits(id: string) {
    const options: HttpOptions = {
      url: `https://api.themoviedb.org/3/movie/${this.id}/credits?api_key=${this.mhs.key}`
    };

    let result = await this.mhs.get(options);
    this.cast = result.data.cast;
    this.crew = result.data.crew;
  }

  // Save the person ID from the API results when they are selected. This id can be used to call other api.
  async savePersonID(id : string) {
    await this.sd.set("selectedPerson", id);
  }

  // If the button is clicked either add or remove from list
  async favButtonClicked() {
    this.pl.toggleList("favMovieList", this.id, this.title, this.posterPath );
  }

  // If the button is clicked either add or remove from list
  async watchLaterButtonClicked() {
    this.pl.toggleList("watchLaterList", this.id, this.title, this.posterPath );
  }

  

    

}
