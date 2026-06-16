import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Output } from '@angular/core';
import { Preference } from '../../services/preference';
import type { Mood as MoodType } from '../../types/moods';
@Component({
  selector: 'app-mood',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mood.html',
  styleUrls: ['./mood.css'],
})
export class Mood {
selectedMood: MoodType = 'happy';
moods: Array<{ name: MoodType; label: string; emoji: string; class: string }> = [
  { name: 'happy', label: 'Happy', emoji: '😊', class: 'happy' },
  { name: 'sad', label: 'Sad', emoji: '😢', class: 'sad' },
  { name: 'excited', label: 'Excited', emoji: '⚡', class: 'excited' },
  { name: 'romantic', label: 'Romantic', emoji: '❤️', class: 'romantic' },
  { name: 'scared', label: 'Scared', emoji: '😱', class: 'scared' },
  { name: 'chill', label: 'Chill', emoji: '😎', class: 'chill' }
];
prefService = inject(Preference );
@Output() select = new EventEmitter<MoodType>();

selectMood(mood: MoodType) {
  this.selectedMood = mood;
  this.select.emit(mood);
   this.prefService.setMood(mood);
}

   

    // this.http.post('/api/mood', { mood }).subscribe();
  
}
