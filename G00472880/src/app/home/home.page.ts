import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonIcon, IonButtons, IonMenuButton } from '@ionic/angular/standalone';

import { addIcons } from 'ionicons'; // Required to register icons
import { heart } from 'ionicons/icons'; // Import the specific icon

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonIcon, IonButtons],
})
export class HomePage {
  constructor() {
    addIcons({ heart });
  }
}
