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

  // Constructor - dependancy injection of  the http and stored data services. 
  constructor(private mhs:MyHttp, private sd: StoredData) { 
    addIcons({ home, heart, bookmarks }); // Icon initialization.
  }

  id : any; 
  personProfile: any = {};
  otherMoviesCast: any = [];
  otherMoviesCrew: any = [];

  /* Ionic life cycle. This is fired when the details page component is being routed to and
  *  is about to animate the view.
  */
  async ionViewWillEnter() {
    this.id = await this.getPersonID(); // id of the selected person is retrieved from memory.
    await this.getPersonDetails(this.id); // function to call person API, the details are returned.
    await this. getPersonCredits(this.id); // function to cal person credits API, the details of movies they have worked in is returned.
    //console.log(this.id);
  }

  // Get the person ID from the memory.
  async getPersonID(){
    return await this.sd.get("selectedPerson");
  }

  // API call for person details. Name, DOB etc. Rended in a card.
  async getPersonDetails(id: string) {
    const options: HttpOptions = {
      url: `https://api.themoviedb.org/3/person/${id}?api_key=${this.mhs.key}`
    };

    let result = await this.mhs.get(options);
    this.personProfile = result.data;

  }

  // API call for person credits. Cast and crew of the movie are saved into arrays so tha the info can be rendered in a card.  
  async getPersonCredits(id: string) {
    const options: HttpOptions = {
      url: `https://api.themoviedb.org/3/person/${id}/movie_credits?api_key=${this.mhs.key}`
    };

    let result = await this.mhs.get(options);
    this.otherMoviesCast = result.data.cast;
    this.otherMoviesCrew = result.data.crew;
   
  }

  /* This function is called when the user selects a movie from the persons credit. This is so that the ID
  *  can be saved to ensure that the correct movie details page is loaded.
  */
  async setMovieID(id : string) {
    const movieObj = {
      id: id,
    };

    await this.sd.set("selectedMovie", JSON.stringify(movieObj));
  }




}
