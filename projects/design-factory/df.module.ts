import { NgModule } from '@angular/core';
import { DfAlertModule } from '@design-factory/design-factory/alert';
import { DfDatePickerModule } from '@design-factory/design-factory/datepicker';
import { DfSelectModule } from '@design-factory/design-factory/select';
import { DfPopoverModule } from '@design-factory/design-factory/popover';
import { DfProgressbarModule } from '@design-factory/design-factory/progressbar';
import { DfAdvancedInputModule } from '@design-factory/design-factory/advanced-input';
import { DfAccessibilityModule } from '@design-factory/design-factory/accessibility';
import { DfSliderModule } from '@design-factory/design-factory/slider';
import { DfTooltipModule } from '@design-factory/design-factory/tooltip';
import { DfAdvancedCardModule } from '@design-factory/design-factory/card';
import { DfProgressIndicatorModule } from '@design-factory/design-factory/progressindicator';
import { DfFooterModule } from '@design-factory/design-factory/footer';
import { DfToastModule } from '@design-factory/design-factory/toast';
import { DfStepperModule } from '@design-factory/design-factory/stepper';

const DF_MODULES = [
  // eslint-disable-next-line @typescript-eslint/no-deprecated
  DfAlertModule,
  DfDatePickerModule,
  DfSelectModule,
  DfProgressbarModule,
  // eslint-disable-next-line @typescript-eslint/no-deprecated
  DfProgressIndicatorModule,
  // eslint-disable-next-line @typescript-eslint/no-deprecated
  DfAdvancedInputModule,
  DfAccessibilityModule,
  // eslint-disable-next-line @typescript-eslint/no-deprecated
  DfSliderModule,
  // eslint-disable-next-line @typescript-eslint/no-deprecated
  DfPopoverModule,
  // eslint-disable-next-line @typescript-eslint/no-deprecated
  DfTooltipModule,
  // eslint-disable-next-line @typescript-eslint/no-deprecated
  DfAdvancedCardModule,
  DfFooterModule,
  // eslint-disable-next-line @typescript-eslint/no-deprecated
  DfToastModule,
  DfStepperModule
];

/**
 * @deprecated Import only the needed modules or use standalone components instead of DfModule
 */
@NgModule({
  imports: DF_MODULES,
  exports: DF_MODULES
})
export class DfModule {}
