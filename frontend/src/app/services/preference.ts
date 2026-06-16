import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import type { Mood } from '../types/moods';

interface Preferences {
  mood: Mood;
  genre: string;
  region: string;
}

@Injectable({ providedIn: 'root' })
export class Preference {

  private preferenceSubject = new BehaviorSubject<Preferences>({
    mood: 'happy',
    genre: '28',
    region: 'en-US'
  });

  preferences$ = this.preferenceSubject.asObservable();
  

  constructor() {
    const saved = localStorage.getItem('preferences');
    if (saved) {
      this.preferenceSubject.next(JSON.parse(saved));
    }
  }

  private updateState(newState: Partial<Preferences>) {
    const updated = { ...this.preferenceSubject.value, ...newState };
    this.preferenceSubject.next(updated);
    localStorage.setItem('preferences', JSON.stringify(updated));
  }

 setMood(mood: Mood) {
  this.updateState({ mood });
}

  setGenre(genre: string) {
    this.updateState({ genre });
  }

  setRegion(region: string) {
    this.updateState({ region });
  }

  getPreferences() {
    return this.preferenceSubject.value;
  }

  resetPreferences() {
    const empty: Preferences = { mood: 'happy', genre: '28', region: 'en-US' };
    this.preferenceSubject.next(empty);
    localStorage.setItem('preferences', JSON.stringify(empty));
  }

  // UI state (optional move to separate service)
  sidebarOpen$ = new BehaviorSubject(false);

  openSidebar() {
    this.sidebarOpen$.next(true);
  }

  closeSidebar() {
    this.sidebarOpen$.next(false);
  }
}
