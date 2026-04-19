import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonIcon, IonButtons, IonText, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonInput } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { addIcons } from 'ionicons'; // Required to register icons
import {search, close, heart, trashBin } from 'ionicons/icons'; // Import the specific icon

import { MyHttp } from '../services/http';
import { HttpOptions } from '@capacitor/core';
import { StoredData } from '../services/stored-data';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonIcon, IonButtons, IonText, IonCard, IonCardHeader, IonCardTitle, IonCardContent, CommonModule, FormsModule, IonInput, RouterLink],
})
export class HomePage {
link: any;
  constructor(private mhs:MyHttp, private sd: StoredData) {
    addIcons({ heart, trashBin, search, close });
  }

  apiKey: string = "bead92a6fcc964dda655b484b7534707";
  trendingMovies: any;
  title: string = "Today's Trending";
  userInput : string = "";

  async ngOnInit() {
    this.getTrendingMovies();
  }

  // Get the trending movies of the day.
  async getTrendingMovies() {
    
    const options: HttpOptions = {
      url: `https://api.themoviedb.org/3/trending/movie/day?api_key=${this.apiKey}`
    };

    let result = await this.mhs.get(options);
    this.trendingMovies = result.data.results;
   // console.log(options.url);
   // console.log(result.data);
    //console.log(this.trendingMovies);
  
  }
  


  // Get the searched movie if the input is not empty
  async getUserInput() {
    console.log("Input value:", this.userInput);
    if ( (this.userInput.trim() !== "" ) ) { // handles empty search or a whitespace search

      //console.log(this.userInput);
      this.title = this.userInput;
  
      const options: HttpOptions = {
        url: `https://api.themoviedb.org/3/search/movie?query=${this.userInput}&api_key=${this.apiKey}`
      };
  
      let result = await this.mhs.get(options);
      this.trendingMovies = result.data.results;
      
     // console.log(options.url);
     // console.log(result.data);
     
    }
    else {
      this.getTrendingMovies(); 
    }
    
  }
 
  async getMovieInfo(id : string, title: string, overview : string) {
    
  const movieObj = {
    id: id,
    title: title,
    overview: overview
  };

    await this.sd.set("selectedMovie", JSON.stringify(movieObj));
  }

  /*
  saveMovieID(id : string) {
    this.sd.set("movieID", id );
  }

  saveMovieTitle(title : string) {
    this.sd.set("movieTitle", title );
  }

  saveMovieOverview(overview : string) {
    this.sd.set("movieOverview", overview )
  }
*/


  // Word limit for overview on the cards to help keep card height similar.
  overviewWordLimit(text:string, limit:number){
    if (text.length <= limit){
      return text;
    }
    return text.substring(0,limit) + '...';
  }



}
