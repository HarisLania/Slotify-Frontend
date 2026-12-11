import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { ConfigService } from '../config/config.service';
import { HealthService } from './health.service';

describe('HealthService', () => {
  let service: HealthService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: ConfigService, useValue: { apiBaseUrl: 'http://api.example.com/api' } },
      ],
    });
    service = TestBed.inject(HealthService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('GETs /health/ at the server root, outside /api', () => {
    service.ping();
    const req = httpMock.expectOne('http://api.example.com/health/');
    expect(req.request.method).toBe('GET');
    req.flush('OK');
  });

  it('swallows failures', () => {
    service.ping();
    const req = httpMock.expectOne('http://api.example.com/health/');
    expect(() =>
      req.error(new ProgressEvent('error'), { status: 503, statusText: 'Service Unavailable' }),
    ).not.toThrow();
  });
});
