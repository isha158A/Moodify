import { Component } from '@angular/core';
import { Navbar } from "../pages/navbar/navbar";
import { RouterOutlet } from "@angular/router";
import { Footer } from "../pages/footer/footer";

@Component({
  selector: 'app-layout',
  imports: [Navbar, RouterOutlet, Footer],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {

}
