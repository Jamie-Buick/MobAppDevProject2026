import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonButton, IonIcon, IonText, IonCard, IonCardHeader, IonCardTitle, IonCardContent } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { home } from 'ionicons/icons';

@Component({
  selector: 'app-fav-movies',
  templateUrl: './fav-movies.page.html',
  styleUrls: ['./fav-movies.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButtons, IonButton, IonIcon, RouterLink, IonText, IonCard, IonCardHeader, IonCardTitle, IonCardContent]
})
export class FavMoviesPage implements OnInit {

  constructor() { 
    addIcons({  home });
}

  ngOnInit() {
  }

}
