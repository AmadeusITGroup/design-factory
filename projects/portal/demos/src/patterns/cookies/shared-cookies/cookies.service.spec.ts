import { beforeEach, describe, expect, it } from 'vitest';
import { CookieService } from './cookies.service';
import { TestBed } from '@angular/core/testing';

describe('CookieService', () => {
  let service: CookieService;

  beforeEach(() => {
    service = TestBed.inject(CookieService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('rejectAll', () => {
    it('should set all preferences to false', () => {
      service.preferences().value.set({
        performance: false,
        functionality: true,
        targeting: false
      });
      service.rejectAll();
      expect(service.preferences().value()).toEqual({
        performance: false,
        functionality: false,
        targeting: false
      });
      service.preferences().value.set({
        performance: true,
        functionality: true,
        targeting: true
      });
      service.rejectAll();
      expect(service.preferences().value()).toEqual({
        performance: false,
        functionality: false,
        targeting: false
      });
    });
  });
  describe('acceptAll', () => {
    it('should set all preferences to true', () => {
      service.preferences().value.set({
        performance: false,
        functionality: false,
        targeting: false
      });
      service.acceptAll();
      expect(service.preferences().value()).toEqual({
        performance: true,
        functionality: true,
        targeting: true
      });
      service.preferences().value.set({
        performance: false,
        functionality: true,
        targeting: false
      });
      service.acceptAll();
      expect(service.preferences().value()).toEqual({
        performance: true,
        functionality: true,
        targeting: true
      });
    });
  });
});
