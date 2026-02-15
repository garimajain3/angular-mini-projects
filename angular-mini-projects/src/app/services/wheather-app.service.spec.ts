import { TestBed } from '@angular/core/testing';

import { WheatherAppService } from './wheather-app.service';

describe('WheatherAppService', () => {
  let service: WheatherAppService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(WheatherAppService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
