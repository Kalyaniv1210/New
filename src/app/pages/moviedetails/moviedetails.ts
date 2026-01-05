import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../../api-service';

@Component({
  selector: 'app-moviedetails',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './moviedetails.html',
  styleUrls: ['./moviedetails.css'],
})
export class Moviedetails implements OnInit {
  movie: any;

  constructor(private route: ActivatedRoute, private api: ApiService) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.api.getmovies().subscribe((data: any) => {
      this.movie = data.find((m: any) => String(m.id) === id);
      console.log('Movie:', this.movie);
    });
  }
}
