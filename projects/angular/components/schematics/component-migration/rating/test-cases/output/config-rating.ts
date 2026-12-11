import { inject } from '@angular/core';
// TODO(df-migration rating.config): [human] Legacy NgbRatingConfig only partially maps to the new API. Review defaults using the rating migration guide.
import { NgbRatingConfig } from '@ng-bootstrap/ng-bootstrap/rating';

const config = inject(NgbRatingConfig);
config.max = 7;
config.readonly = true;
config.resettable = true;
config.tabindex = -1;
