import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Output } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { Preference } from '../../services/preference';

@Component({
  selector: 'app-region',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './region.html',
  styleUrl: './region.css',
})
export class Region {

languages = [
  { name: 'हिंदी', code: 'hi-IN' },
  { name: 'தமிழ்', code: 'ta-IN' },
  { name: 'తెలుగు', code: 'te-IN' },
  { name: 'മലയാളം', code: 'ml-IN' },
  { name: 'বাংলা', code: 'bn-IN' },
  { name: 'ਪੰਜਾਬੀ', code: 'pa-IN' },
  { name: 'ಕನ್ನಡ', code: 'kn-IN' },
  { name: 'मराठी', code: 'mr-IN' },
  { name: 'English (US)', code: 'en-US' },
  { name: 'English (UK)', code: 'en-GB' },
  { name: '한국어', code: 'ko-KR' },
  { name: '日本語', code: 'ja-JP' },
  { name: 'Français', code: 'fr-FR' },
  { name: 'Español', code: 'es-ES' },
  { name: 'Deutsch', code: 'de-DE' },
  { name: 'Italiano', code: 'it-IT' },
  { name: '中文', code: 'zh-CN' },
  { name: 'Русский', code: 'ru-RU' },
  { name: 'العربية', code: 'ar-SA' }
];
  selectedLang = 'bn';

  prefService = inject(Preference);

@Output() select = new EventEmitter<string>();
selectLanguage(code: string) {
  this.selectedLang = code;
  this.prefService.setRegion(code);
  this.select.emit(code);
}
  trackByCode(index: number, item: any) {
  return item.code;
}
}
