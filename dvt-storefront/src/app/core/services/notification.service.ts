import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  message = signal<string | null>(null);
  type = signal<'success' | 'error' | 'info'>('success');

  show(text: string, type: 'success' | 'error' | 'info' = 'success'): void {
    this.message.set(text);
    this.type.set(type);

    setTimeout(() => {
      this.message.set(null);
    }, 3000);
  }
}


