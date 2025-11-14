import { HttpClient } from '@angular/common/http';
import { Component, VERSION } from '@angular/core';
import { GithubService } from './Githubservice';

@Component({
  selector: 'my-app',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  username = '';
  includeForks = false;
  repos: any[] = [];
  errorMessage = '';

  constructor(private githubService: GithubService) {}

  onSubmit() {
    this.errorMessage = '';
    this.repos = [];

    this.githubService.getRepos(this.username).subscribe({
      next: (data: any) => {
        let result = data;

        // Default: exclude forks
        if (!this.includeForks) {
          result = result.filter((r: any) => !r.fork);
        }

        // Sort by size descending
        result = result.sort((a: any, b: any) => b.size - a.size);

        this.repos = result;
      },
      error: (err: any) => {
        this.errorMessage = err.message;
      },
    });
  }
}
