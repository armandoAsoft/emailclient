import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { tap } from 'rxjs';

interface UsernameAvailableResponse {
  available: boolean
}

interface Credentials {
  username: string,
  password: string,
  passwordConfirmation: string
}

interface SignupResponse {
  username: string
}

interface SignedinResponse {
  authenticated: boolean,
  username: string
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private rootUrl = 'https://api.angular-email.com/auth';
  private platformId = inject(PLATFORM_ID);

  private user = signal('');
  username = this.user.asReadonly();

  private isSignedin = signal(false);
  signedin = this.isSignedin.asReadonly();

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      this.isSignedin.set(!!localStorage.getItem('token'));
    }
  }

  usernameAvailable(username: string) {
    return this.http.post<UsernameAvailableResponse>(`${this.rootUrl}/username`, { username: username });
  }

  signup(credentials: Credentials) {
    return this.http.post<SignupResponse>(
      `${this.rootUrl}/signup`,
      credentials
    ).pipe(
      tap((response) => {
        if(isPlatformBrowser(this.platformId)) {
          localStorage.setItem('token', 'true');
        }
        this.isSignedin.set(true);
        this.user.set(response.username);
      })
    );
  }

  checkAuth() {
    return this.http.get<SignedinResponse>(`${this.rootUrl}/signedin`).pipe(
      tap((response) => {
        if(isPlatformBrowser(this.platformId)) {
          localStorage.setItem('token', response.authenticated.toString());
        }
        this.isSignedin.set(response.authenticated);
        this.user.set(response.username);
      })
    )
  }

  signout() {
    return this.http.post(`${this.rootUrl}/signout`, {}).pipe(
      tap(response => {
        if(isPlatformBrowser(this.platformId)) {
          localStorage.removeItem('token');
        }
        this.isSignedin.set(false);
      })
    );
  }

  signin(credentials: Partial<Credentials>) {
    return this.http.post<Credentials>(`${this.rootUrl}/signin`, credentials).pipe(
      tap((response) => {
        if(isPlatformBrowser(this.platformId)) {
          localStorage.setItem('token', 'true');
        }
        this.isSignedin.set(true);
        this.user.set(response.username);
      })
    );
  }
}
