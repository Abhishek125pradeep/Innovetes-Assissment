import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GithubService {
  constructor(private http: HttpClient) {}

  getRepos(username: string) {
    const url = `https://api.github.com/users/${username}/repos`;

    return this.http.get(url).pipe(
      catchError((error: HttpErrorResponse) => {
        return throwError(
          () =>
            new Error(
              error.status === 404 ? 'User not found' : 'Something went wrong'
            )
        );
      })
    );
  }
}
