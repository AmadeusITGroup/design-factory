import { inject } from '@angular/core';
import { NgbRatingConfig } from '@ng-bootstrap/ng-bootstrap/rating';

const config = inject(NgbRatingConfig);
config.max = 7;
config.readonly = true;
config.resettable = true;
config.tabindex = -1;
