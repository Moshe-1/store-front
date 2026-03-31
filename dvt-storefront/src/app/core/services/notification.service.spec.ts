import { TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { NotificationService } from './notification.service';

describe('NotificationService', () => {
  let service: NotificationService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [NotificationService]
    });
    service = TestBed.inject(NotificationService);

    vi.useFakeTimers();
  });

  it('should initialize with null message', () => {
    expect(service.message()).toBeNull();
  });

  it('should set message and type when show is called', () => {
    service.show('Test Message', 'error');

    expect(service.message()).toBe('Test Message');
    expect(service.type()).toBe('error');
  });

  it('should clear message after 3 seconds', () => {
    service.show('Temporary Message');
    expect(service.message()).toBe('Temporary Message');

    vi.advanceTimersByTime(3000);

    expect(service.message()).toBeNull();
  });
});
