import { DfSeparator } from '@design-factory/angular/separator';
import { Component } from '@angular/core';

@Component({
  selector: 'app-mechanical-separator',
  template: `
    <!-- TODO(df-migration separator.review): This separator was migrated automatically. Verify spacing, appearance, semantics, and vertical height. -->
    <df-separator class="my-6" />
    <!-- TODO(df-migration separator.review): This separator was migrated automatically. Verify spacing, appearance, semantics, and vertical height. -->
    <df-separator class="my-3" />
    <!-- TODO(df-migration separator.review): This separator was migrated automatically. Verify spacing, appearance, semantics, and vertical height. -->
    <df-separator class="mt-7 mb-6" />
    <!-- TODO(df-migration separator.review): This separator was migrated automatically. Verify spacing, appearance, semantics, and vertical height. -->
    <df-separator class="mb-2 mt-6" />
    <!-- TODO(df-migration separator.review): This separator was migrated automatically. Verify spacing, appearance, semantics, and vertical height. -->
    <df-separator class="mx-2 my-6" />
    <!-- TODO(df-migration separator.review): This separator was migrated automatically. Verify spacing, appearance, semantics, and vertical height. -->
    <df-separator />

    <!-- TODO(df-migration separator.review): This separator was migrated automatically. Verify spacing, appearance, semantics, and vertical height. -->
    <df-separator class="mx-2" orientation="vertical" />
    <!-- TODO(df-migration separator.review): This separator was migrated automatically. Verify spacing, appearance, semantics, and vertical height. -->
    <!-- TODO(df-migration separator.custom-styles): [human] Custom separator styling was preserved. Retarget legacy hr or vertical-separator CSS as needed. -->
    <df-separator class="custom-vertical" style="height: 1rem" orientation="vertical" />
    <!-- TODO(df-migration separator.review): This separator was migrated automatically. Verify spacing, appearance, semantics, and vertical height. -->
    <df-separator class="my-2" />
    <!-- TODO(df-migration separator.review): This separator was migrated automatically. Verify spacing, appearance, semantics, and vertical height. -->
    <!-- TODO(df-migration separator.custom-styles): [human] Custom separator styling was preserved. Retarget legacy hr or vertical-separator CSS as needed. -->
    <df-separator class="my-3 border border-info opacity-100" />
  `,
  styleUrl: './mechanical-separator.component.scss',
  imports: [DfSeparator]
})
export class MechanicalSeparatorComponent {}
