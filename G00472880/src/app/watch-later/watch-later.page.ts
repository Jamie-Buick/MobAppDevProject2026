import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonButton, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons'; // Required to register icons
import { heart } from 'ionicons/icons'; // Import the specific icon

@Component({
  selector: 'app-watch-later',
  templateUrl: './watch-later.page.html',
  styleUrls: ['./watch-later.page.scss'],
  standalone: true,
  imports: [IonContent, RouterLink, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButtons, IonButton, IonIcon]
})
export class WatchLaterPage implements OnInit {

  constructor() { 
    addIcons({ heart});
  }

  ngOnInit() {
  }

}
