import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'https://exemplu.com/api/login';  // Înlocuiește cu URL-ul serverului tău

  constructor(private http: HttpClient) { }

  // Loghează utilizatorul
  login(username: string, password: string): Observable<any> {
    const body = { username, password };
    return this.http.post(this.apiUrl, body);
  }

  // Verifică dacă utilizatorul este autentificat
  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');  // Verifică dacă există un token în localStorage
  }

  // Deconectează utilizatorul
  logout(): void {
    localStorage.removeItem('token');
  }
}
