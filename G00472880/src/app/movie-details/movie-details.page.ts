import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonHeader, IonTitle, IonToolbar, IonButtons, IonButton, IonIcon } from '@ionic/angular/standalone';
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
  imports: [IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButtons, IonButton, IonIcon, RouterLink]
})
export class MovieDetailsPage implements OnInit {

  constructor(private mhs:MyHttp, private sd: StoredData) {
    addIcons({  home, heart });
   }

  apiKey: string = "bead92a6fcc964dda655b484b7534707";


  async ngOnInit() {
    const id = await this.sd.get("movieID");
    console.log(id);
    await this.getMovieDetails(id);
    // Now call your http service using the ID
    //this.getMovieDetails(id);
  }


  async getMovieDetails(id: string) {
    const options: HttpOptions = {
      url: `https://api.themoviedb.org/3/movie/${id}/credits?api_key=${this.apiKey}`
    };

    let result = await this.mhs.get(options);
    console.log(result.data)
  }

}
