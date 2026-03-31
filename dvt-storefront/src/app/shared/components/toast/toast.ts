import { Component, inject } from '@angular/core';
import { NotificationService } from '../../../core/services/notification.service';
import { NgClass } from '@angular/common';

@Component({
  selector: 'dvt-toast',
  standalone: true,
  imports: [NgClass],
  templateUrl: 'toast.html',
  styleUrls: ['./toast.scss']
})
export class ToastComponent {
  notification = inject(NotificationService);
}
