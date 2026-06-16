import { Component, EventEmitter, Output } from '@angular/core';
import { Mood } from "../mood/mood";
import { GenreComponent } from "../genre/genre";
import { Region } from "../region/region";

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [Mood, GenreComponent, Region],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
  selectedMood = '';
  selectedGenre = '';
  selectedRegion = '';

  @Output() close = new EventEmitter();
  @Output() generate = new EventEmitter<any>();
  onGenerate() {
    this.generate.emit({
      mood: this.selectedMood,
      genre: this.selectedGenre,
      region: this.selectedRegion,
    });
    this.close.emit();
  }
}
