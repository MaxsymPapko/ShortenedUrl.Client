import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UrlsTableComponent } from './components/urls-table/urls-table.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, UrlsTableComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('UrlShortener.Client');
}
