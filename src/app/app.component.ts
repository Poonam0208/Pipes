import { Component } from '@angular/core';
import { raceWith } from 'rxjs';
import { cricketers } from './shared/const/players';
import { Ipyear } from './shared/models/players';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Pipes Lorem ipsum dolor sit, amet consectetur adipisicing elit. Fuga nisi rerum maxime porro quam consectetur optio dolorum ducimus. Cupiditate unde doloremque ex quasi distinctio quam ab quia quisquam nihil enim';

  // course = {
  //   title : 'Angular Devlopment',
  //   student : 123456,
  //   rating : 4.6,
  //   price : 1999,
  //   releaseDate : new Date(2025, 1, 26)
  // }


  playersArr = cricketers

  searchValue !:string
 
 

}
 