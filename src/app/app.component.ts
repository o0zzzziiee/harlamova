import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Header } from './components/header/header';
import { Hero } from './components/hero/hero';
import { About } from './components/about/about';
import { Portfolio } from './components/portfolio/portfolio';
import { Contact } from './components/contact/contact';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, Header, Hero, About, Portfolio, Contact, Footer],
  templateUrl: './app.html',
  styleUrls: ['./app.scss'],
})
export class App {
  title = 'photographer-portfolio';
}
