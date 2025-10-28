import { Component, OnInit } from '@angular/core';
import { UrlService, ShortUrl } from '../../services/url.services';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-urls-table',
  templateUrl: './urls-table.component.html',
  standalone: true,
  imports: [FormsModule, CommonModule]
})
export class UrlsTableComponent implements OnInit {
  urls: ShortUrl[] = [];
  newUrl = '';

  constructor(private urlService: UrlService, private router: Router) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.urlService.getAll().subscribe(data => this.urls = data);
  }

  add() {
    if (!this.newUrl) return;
    this.urlService.create(this.newUrl).subscribe({
      next: () => {
        this.newUrl = '';
        this.load();
      },
      error: (err) => alert(err.error || err)
    });
  }

  delete(id: number) {
    if (!confirm('Delete?')) return;
    this.urlService.delete(id).subscribe({
      next: () => this.load(),
      error: (err) => alert(err)
    });
  }

  view(id: number) {
    this.router.navigate(['/url-info', id]);
  }
  get token(): string | null {
  return localStorage.getItem('token');
}

}
