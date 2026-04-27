import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonButton, IonIcon, IonCard, IonCardTitle, IonCardHeader, IonCardContent } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons'; // Required to register icons
import { heart, home } from 'ionicons/icons'; // Import the specific icon
import { PersonalLists } from '../services/personal-lists';
import { StoredData } from '../services/stored-data';

@Component({
  selector: 'app-watch-later',
  templateUrl: './watch-later.page.html',
  styleUrls: ['./watch-later.page.scss'],
  standalone: true,
  imports: [IonContent, RouterLink, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButtons, IonButton, IonIcon, IonCard, IonCardTitle, IonCardHeader, IonCardContent]
})
export class WatchLaterPage {
 
  watchLater: any;
  // Constructor - dependancy injection of the personlist and stored data services. 

  constructor(private pl : PersonalLists, private sd: StoredData) { 
    addIcons({ heart, home}); // init icons for page.
  }

  // Get the watch later list from memory when component loading.
  async ionViewWillEnter() {
    this.watchLater = await this.pl.getWatchLaterList();
  }

  // Save the movie ID if a movie is selected by the user.
  async setMovieID(id : string) {
    const movieObj = {
      id: id,
    };

    await this.sd.set("selectedMovie", JSON.stringify(movieObj));
  }

}
