import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonButton, IonIcon, IonCard, IonCardHeader, IonCardTitle, IonCardContent } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { home, bookmarks } from 'ionicons/icons';
import { PersonalLists } from '../services/personal-lists';
import { StoredData } from '../services/stored-data';

@Component({
  selector: 'app-fav-movies',
  templateUrl: './fav-movies.page.html',
  styleUrls: ['./fav-movies.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButtons, IonButton, IonIcon, RouterLink, IonCard, IonCardHeader, IonCardTitle, IonCardContent]
})
export class FavMoviesPage  {
  
  // Constructor - dependancy injection of the person list and stored data storage services. 
  constructor(private pl : PersonalLists, private sd: StoredData) { 
    addIcons({  home, bookmarks }); // Initalize required icons.
  }

  favMovies : any; 

  // Ionic life cycle. This is fired when the details page component is being routed to and is about to animate the view.
  async ionViewWillEnter() {
    this.favMovies = await this.pl.getFavList(); // Get the list of favourite movies from the memory using the pl service
  }

  // The user can select a movie from the list. We need to save the ID of the movie selected so that the movie details can be rendered with the correct movie.
  async setMovieID(id : string) {
    const movieObj = {
      id: id,
    };

    await this.sd.set("selectedMovie", JSON.stringify(movieObj));
  }


  

}
