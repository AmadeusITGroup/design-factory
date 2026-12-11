import { Component, ElementRef, signal, viewChild, viewChildren } from '@angular/core';
import { DfButton } from '@design-factory/angular/button';
import { DfTag } from '@design-factory/angular/tag';

const CITIES = ['Paris', 'Berlin', 'Madrid', 'Rome'];

@Component({
  selector: 'df-demo-tag-removable',
  templateUrl: './tag-removable.html',
  imports: [DfTag, DfButton]
})
export class DfDemoTagRemovable {
  readonly cities = signal([...CITIES]);
  private readonly tags = viewChildren(DfTag);
  private readonly resetButton = viewChild.required<ElementRef<HTMLButtonElement>>('resetButton');

  remove(index: number) {
    // The removed tag had the focus: move it to the next tag, the previous one, or the reset button.
    const tags = this.tags();
    const nextFocus = tags[index + 1] ?? tags[index - 1] ?? this.resetButton().nativeElement;
    nextFocus.focus();
    this.cities.update((cities) => cities.filter((_, i) => i !== index));
  }

  reset() {
    this.cities.set([...CITIES]);
  }
}
