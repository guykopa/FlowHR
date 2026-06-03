import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink, MatButtonModule, MatIconModule],
  template: `
    <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:70vh;gap:16px;color:#757575">
      <mat-icon style="font-size:80px;height:80px;width:80px;opacity:0.3">search_off</mat-icon>
      <h1 style="font-size:32px;font-weight:300;margin:0">Page introuvable</h1>
      <p style="margin:0">La page que vous cherchez n'existe pas.</p>
      <a mat-raised-button color="primary" routerLink="/dashboard">
        <mat-icon>home</mat-icon> Retour au dashboard
      </a>
    </div>
  `,
})
export class NotFoundComponent {}
