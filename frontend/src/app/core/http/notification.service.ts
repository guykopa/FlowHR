import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Notification } from '../models/notification.model';

@Injectable({ providedIn: 'root' })
export class NotificationApiService {
  constructor(private http: HttpClient) {}

  getNotifications(userId: string): Observable<Notification[]> {
    return this.http.get<Notification[]>(`/api/notifications/${userId}`);
  }

  markAsRead(id: string): Observable<Notification> {
    return this.http.patch<Notification>(`/api/notifications/${id}/read`, {});
  }
}
