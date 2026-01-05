import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ApiService } from '../../api-service';
import { Router, RouterLink } from "@angular/router";

@Component({
  selector: 'app-card',

  templateUrl: './cards.html',
  styleUrls: ['./cards.css'],
})
export class cards implements OnInit  {
  count = Array(6);
  prodCards: any[] = [];

  constructor(
    private api_service: ApiService,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.api_service.getmovies().subscribe((res: any) => {
      this.prodCards = res.data;
      this.cdr.detectChanges();
    });
  }

  viewProductDetails(movie: any) {
    this.router.navigate(['/movie', movie.id], { state: { movie } });
  }
}
