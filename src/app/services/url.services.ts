import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ShortUrl {
  id: number;
  originalUrl: string;
  shortCode: string;
  createdById: string;
  createdAt: string;
  createdBy?: { email?: string };
}

@Injectable({ providedIn: 'root' })
export class UrlService {
  private base = 'https://localhost:7235/api/shorturls'; // backend port

  constructor(private http: HttpClient) {}

  getAll(): Observable<ShortUrl[]> {
    return this.http.get<ShortUrl[]>(this.base);
  }

  create(originalUrl: string) {
    return this.http.post(this.base, { originalUrl });
  }

  delete(id: number) {
    return this.http.delete(`${this.base}/${id}`);
  }

  getById(id: number) {
    return this.http.get<ShortUrl>(`${this.base}/${id}`);
  }
}
