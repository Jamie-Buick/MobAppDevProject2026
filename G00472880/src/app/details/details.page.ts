import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { MyHttp } from '../services/http';
import { StoredData } from '../services/stored-data';
import { HttpOptions } from '@capacitor/core';

@Component({
  selector: 'app-details',
  templateUrl: './details.page.html',
  styleUrls: ['./details.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class DetailsPage implements OnInit {

  constructor(private mhs:MyHttp, private sd: StoredData) { }

  apiKey: string = "bead92a6fcc964dda655b484b7534707";
  id : any;

  async ngOnInit() {
    this.id = await this.getPersonID();
    await this.getPersonDetails(this.id);
    console.log(this.id);
  }

  async getPersonID(){
    return await this.sd.get("selectedPerson");
  }

  async getPersonDetails(id: string) {
    const options: HttpOptions = {
      url: `https://api.themoviedb.org/3/person/${id}?api_key=${this.apiKey}`
    };

    let result = await this.mhs.get(options);
    console.log(result.data);
    
  }



}
