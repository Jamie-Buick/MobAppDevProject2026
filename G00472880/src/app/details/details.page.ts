import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonButton, IonIcon, IonCard, IonItem, IonLabel, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonList, IonThumbnail } from '@ionic/angular/standalone';
import { MyHttp } from '../services/http';
import { StoredData } from '../services/stored-data';
import { HttpOptions } from '@capacitor/core';
import { RouterLink } from '@angular/router';
import { heart, home,bookmarks } from 'ionicons/icons';
import { addIcons } from 'ionicons';

@Component({
  selector: 'app-details',
  templateUrl: './details.page.html',
  styleUrls: ['./details.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButtons, IonButton, IonIcon, RouterLink, IonCard, IonItem, IonLabel, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonList, IonThumbnail]
})
export class DetailsPage  {

  constructor(private mhs:MyHttp, private sd: StoredData) { 
    addIcons({ home, heart, bookmarks });
  }

  id : any;
  personProfile: any = {};
  otherMoviesCast: any = [];
  otherMoviesCrew: any = [];

  

  async ionViewWillEnter() {
    this.id = await this.getPersonID();
    await this.getPersonDetails(this.id);
    await this. getPersonCredits(this.id);
    //console.log(this.id);
  }

  async getPersonID(){
    return await this.sd.get("selectedPerson");
  }

  async getPersonDetails(id: string) {
    const options: HttpOptions = {
      url: `https://api.themoviedb.org/3/person/${id}?api_key=${this.mhs.key}`
    };

    let result = await this.mhs.get(options);
    this.personProfile = result.data;

  }

  
  async getPersonCredits(id: string) {
    const options: HttpOptions = {
      url: `https://api.themoviedb.org/3/person/${id}/movie_credits?api_key=${this.mhs.key}`
    };

    let result = await this.mhs.get(options);
    this.otherMoviesCast = result.data.cast;
    this.otherMoviesCrew = result.data.crew;
   
  }

  async setMovieID(id : string) {
    
    const movieObj = {
      id: id,

    };
    await this.sd.set("selectedMovie", JSON.stringify(movieObj));
  }




}
