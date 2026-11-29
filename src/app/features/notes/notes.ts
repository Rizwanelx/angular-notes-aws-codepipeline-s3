import { Component, inject, signal, OnInit } from '@angular/core';
import { AsyncPipe, DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { OidcSecurityService } from 'angular-auth-oidc-client';

// Replace with your Cognito Hosted UI domain, e.g.:
// https://your-app.auth.ap-south-1.amazoncognito.com

const COGNITO_DOMAIN = 'https://ap-south-101mkhjn0y.auth.ap-south-1.amazoncognito.com';
const CLIENT_ID = '88com5o2fg2b1vrqge85jbf3m';
const LOGOUT_URI = 'https://d1ovqobo72b007.cloudfront.net/';

@Component({
  selector: 'app-notes',
  imports: [AsyncPipe, DatePipe],
  templateUrl: './notes.html',
})
export class NotesComponent implements OnInit {
  private readonly http = inject(HttpClient);
  private readonly oidcSecurityService = inject(OidcSecurityService);

  apiUrl = 'https://cltvoua953.execute-api.ap-south-1.amazonaws.com/dev/notes';

  notes = signal<any[]>([]);
  isLoading = signal<boolean>(true);
  errorMessage = signal<string | null>(null);
  userData$ = this.oidcSecurityService.userData$;

  ngOnInit(): void {
    this.getNotes();
  }

  logout(): void {
    if (window.sessionStorage) {
      window.sessionStorage.clear();
    }
    window.location.href =
      `${COGNITO_DOMAIN}/logout?client_id=${CLIENT_ID}&logout_uri=${encodeURIComponent(LOGOUT_URI)}`;
  }

  getNotes(): void {
    this.http.get(this.apiUrl).subscribe({
      next: (data: any) => {
        this.notes.set(data);
        this.isLoading.set(false);
        console.log('Notes fetched:', this.notes());
      },
      error: (error) => {
        this.isLoading.set(false);
        this.errorMessage.set('Error fetching notes.');
        console.error('Error fetching notes:', error);
      }
    });
  }

  createNote(): void {
    const newNote = { title: 'New Note', content: 'This is a new note.' };
    this.http.post(this.apiUrl, newNote).subscribe({
      next: (createdNote: any) => {
        this.notes.update((notes) => [...notes, createdNote]);
      },
      error: (error) => console.error('Error creating note:', error)
    });
  }

  deleteNote(noteId: string): void {
    this.http.delete(`${this.apiUrl}/${noteId}`).subscribe({
      next: () => {
        this.notes.update((notes) => notes.filter((note) => note.noteId !== noteId));
      },
      error: (error) => console.error('Error deleting note:', error)
    });
  }
}
