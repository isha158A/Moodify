import { Component } from '@angular/core';
import { AfterViewInit, ElementRef, Input, OnDestroy, ViewChild } from '@angular/core';
import videojs from 'video.js';
import 'videojs-youtube';
import 'videojs-youtube';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-trailer',
  imports: [],
  templateUrl: './trailer.html',
  styleUrl: './trailer.css',
})
export class Trailer implements AfterViewInit, OnDestroy {

  @Input() youtubeKey!: string;

  @ViewChild('videoPlayer', { static: true }) videoPlayer!: ElementRef;

  player: any;

  ngAfterViewInit() {
    this.player = videojs(this.videoPlayer.nativeElement, {
      controls: true,
      autoplay: true,
      fluid: true,
      sources: [
        {
          src: `https://www.youtube.com/watch?v=${this.youtubeKey}`,
          type: 'video/youtube'
        }
      ]
    });
  }


constructor(private route: ActivatedRoute) {}

ngOnInit() {
  const id = this.route.snapshot.paramMap.get('id');
  console.log(id); // 1226863
}
  ngOnDestroy() {
    if (this.player) {
      this.player.dispose();
    }
  }
}

