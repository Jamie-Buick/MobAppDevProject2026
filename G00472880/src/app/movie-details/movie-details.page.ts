import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonHeader, IonTitle, IonToolbar, IonButtons, IonButton, IonIcon, IonContent, IonText, IonCardHeader, IonCardTitle, IonCardContent } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { home, heart } from 'ionicons/icons';
import { MyHttp } from '../services/http';
import { StoredData } from '../services/stored-data';
import { HttpOptions } from '@capacitor/core';


@Component({
  selector: 'app-movie-details',
  templateUrl: './movie-details.page.html',
  styleUrls: ['./movie-details.page.scss'],
  standalone: true,
  imports: [IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButtons, IonButton, IonIcon, RouterLink, IonContent, IonText, IonCardHeader, IonCardTitle, IonCardContent]
})
export class MovieDetailsPage  {

  constructor(private mhs:MyHttp, private sd: StoredData ) {
    addIcons({  home, heart });
    
   }

  apiKey: string = "bead92a6fcc964dda655b484b7534707";
  storedMovieInfo : any = {}; // Setting this to empty object stopped errors with rendering before sd got movieInfo
  cast: any;
  crew : any;


  async ionViewWillEnter() {

    this.cast = [];
    this.crew = [];

    const id = await this.sd.get("selectedMovie");
    //console.log(id);
    await this.getMovieInfo();
    await this.getMovieDetails(id);
 
  }

 async getMovieInfo(){
    this.storedMovieInfo = JSON.parse(await this.sd.get("selectedMovie"));
    //console.log(this.storedMovieInfo);
    //console.log(this.storedMovieInfo.title);

  }

  async getMovieDetails(id: string) {
    const options: HttpOptions = {
      url: `https://api.themoviedb.org/3/movie/${this.storedMovieInfo.id}/credits?api_key=${this.apiKey}`
    };

    let result = await this.mhs.get(options);
    this.cast = result.data.cast;
    this.crew = result.data.crew;
   // console.log(this.crew);
    
  }

  async savePersonID(id : string) {
    await this.sd.set("selectedPerson", id);
  }
    

}
