import { TestBed } from '@angular/core/testing';

import { CompressImageService } from './tern-compress-image.service';

describe('CompressImageService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: CompressImageService = TestBed.inject(CompressImageService);
    expect(service).toBeTruthy();
  });
});
