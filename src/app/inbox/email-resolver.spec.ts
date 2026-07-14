import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';

import { emailResolver } from './email-resolver';
import { Email } from './email';

describe('emailResolver', () => {
  const executeResolver: ResolveFn<Email> = (...resolverParameters) =>
    TestBed.runInInjectionContext(() => emailResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
