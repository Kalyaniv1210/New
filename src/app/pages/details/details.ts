import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../../api-service';
import { cards } from "../../components/cards/cards";

@Component({
  selector: 'app-details',
  templateUrl: './details.html',
  styleUrls: ['./details.css'],
  imports: [cards]
})
export class DetailsComponent {

  prodCards: any[] = [];

  constructor(private router: Router, private api: ApiService) {}

  ngOnInit() {
    this.api.getmovies().subscribe((data: any) => {
      this.prodCards = data;
    });
  }

 viewProductDetails(movie: any) {
  this.router.navigate(['/moviedetails', movie.id]);
}

}

