import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { Navbar } from "../navbar/navbar";
import { MovieCategory } from '../movie-category/movie-category';
import { MyList } from '../../services/my-list';
import { Subscription } from 'rxjs';
import { MovieDetails } from '../movie-details/movie-details';

@Component({
  selector: 'app-mylist',
  standalone: true,
  imports: [Navbar, MovieCategory,MovieDetails],
  templateUrl: './mylist.html',
  styleUrl: './mylist.css',
})
export class Mylist implements OnInit, OnDestroy {

  private subs = new Subscription(); 

  myListService = inject(MyList);
  getListVideos: any[] = [];

 ngOnInit() {
  this.myListService.getMyList().subscribe(res => {
    this.getListVideos = res.myList;
  });
}

  ngOnDestroy() {
    this.subs.unsubscribe(); 
  }
}