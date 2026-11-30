import { TestBed } from '@angular/core/testing';
import { Auth } from '@angular/fire/auth';
import { of } from 'rxjs';

import { AuthService } from './auth';

describe('AuthService', () => {
  let service: AuthService;
  let authMock: any;

  beforeEach(() => {
    authMock = {
      currentUser: null
    };

    TestBed.configureTestingModule({
      providers: [
        AuthService,
        { provide: Auth, useValue: authMock }
      ]
    });
    service = TestBed.inject(AuthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
