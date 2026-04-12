import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonIcon, IonButtons, IonSearchbar, IonText, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonCardSubtitle } from '@ionic/angular/standalone';

import { addIcons } from 'ionicons'; // Required to register icons
import {search, close, heart, trashBin } from 'ionicons/icons'; // Import the specific icon

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonIcon, IonButtons, IonSearchbar, IonText, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonCardSubtitle],
})
export class HomePage {
  constructor() {
    addIcons({ heart, trashBin, search,  close });
  }
}
