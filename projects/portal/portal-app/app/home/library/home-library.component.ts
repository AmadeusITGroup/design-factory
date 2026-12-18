import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DfIconButton } from '@design-factory/angular/button';
import { DfCard, DfCardHeader } from '@design-factory/angular/card';
import { DfIcon } from '@design-factory/angular/icon';
import { DfWavesOfProgressDirective } from '@design-factory/design-factory/waves';

@Component({
  selector: 'df-demo-home-library',
  templateUrl: './home-library.component.html',
  styleUrl: './home-library.component.scss',
  imports: [RouterLink, DfCard, DfCardHeader, DfIcon, DfIconButton, DfWavesOfProgressDirective],
  host: { class: 'd-block' }
})
export class HomeLibraryComponent {
  readonly libraryCards = [
    { title: 'Foundations', route: '/foundations', icon: 'fa-layer-group' },
    { title: 'Components', route: '/components/overview', icon: 'fa-diamonds-4' },
    { title: 'Patterns', route: '/patterns', icon: 'fa-objects-column' }
  ];
}
