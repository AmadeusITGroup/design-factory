import { TestBed } from '@angular/core/testing';

import { AppComponent } from './app.component';
import { HttpClient } from '@angular/common/http';
import { of } from 'rxjs';
import { beforeEach, describe, expect, it, Mock, vi } from 'vitest';
import { provideRouter } from '@angular/router';

describe('AppComponent', () => {
  let httpClientSpy: { get: Mock };

  beforeEach(() => {
    // Mock HttpClient
    httpClientSpy = {
      get: vi.fn(() => of([]))
    };
    TestBed.configureTestingModule({
      providers: [provideRouter([]), { provide: HttpClient, useValue: httpClientSpy }]
    });
  });

  it('should create the app', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.debugElement.componentInstance;
    await fixture.whenStable();
    expect(app).toBeTruthy();
  });
});
