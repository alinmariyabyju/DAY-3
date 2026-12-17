import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Accordion } from './accordion/accordion';
import { Carousel } from './carousel/carousel';
import { About } from './about/about';
import { Home } from './home/home';
import { Contact } from './contact/contact';

@Component({
  imports: [ Navbar, RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('website');
}
