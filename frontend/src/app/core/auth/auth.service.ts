import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap, map } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly TOKEN_KEY = 'flowhrs_token';
  private token: string | null = null;

  constructor(private http: HttpClient) {
    this.token = localStorage.getItem(this.TOKEN_KEY);
  }

  login(email: string, password: string): Observable<void> {
    return this.http.post<{ token: string }>('/auth/login', { email, password }).pipe(
      tap(res => {
        this.token = res.token;
        localStorage.setItem(this.TOKEN_KEY, res.token);
      }),
      map(() => void 0)
    );
  }

  logout(): void {
    this.token = null;
    localStorage.removeItem(this.TOKEN_KEY);
  }

  getToken(): string | null { return this.token; }

  isAuthenticated(): boolean { return this.token !== null; }

  getUserClaim(claim: string): string | null {
    if (!this.token) return null;
    try {
      const payload = JSON.parse(atob(this.token.split('.')[1]));
      return payload[claim] ?? null;
    } catch {
      return null;
    }
  }
}
